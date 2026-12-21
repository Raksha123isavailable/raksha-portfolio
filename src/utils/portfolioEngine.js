/**
 * Flexible Portfolio Engine
 * Automatically calculates Raksha's current BIM semester (5 -> 6 -> 7 -> 8)
 * based on schedule dates, and merges any live edits/customizations cleanly.
 */

export const PORTFOLIO_STORAGE_KEY = 'raksha_portfolio_overrides_v1';

export function formatOrdinal(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return '';
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function addMonths(date, months) {
  const d = new Date(date.getTime());
  const targetMonth = d.getMonth() + months;
  d.setMonth(targetMonth);
  return d;
}

export function computeSemesterState(schedule = {}, nowInput = new Date()) {
  const baseSemester = Math.max(1, Math.min(8, Number(schedule.baseSemester) || 5));
  const monthsPerSemester = Math.max(3, Math.min(12, Number(schedule.monthsPerSemester) || 6));
  const maxSemester = Math.max(baseSemester, Math.min(8, Number(schedule.maxSemester) || 8));
  const baseDate = schedule.baseDate ? new Date(`${schedule.baseDate}T00:00:00`) : new Date('2026-12-01T00:00:00');
  const validBaseDate = Number.isNaN(baseDate.getTime()) ? new Date('2026-12-01T00:00:00') : baseDate;

  const manual = schedule.manualSemester;
  const autoAdvance = schedule.autoAdvance !== false;
  const graduateAfterMax = schedule.graduateAfterMax !== false;

  // 1. Explicit manual override ('graduated' or 1..8)
  if (manual === 'graduated') {
    return {
      mode: 'manual',
      semesterNumber: maxSemester,
      isGraduated: true,
      shortLabel: 'BIM Graduate',
      fullLabel: 'BIM Graduate',
      hyphenLabel: 'BIM graduate',
      nextAdvanceDate: null,
    };
  }

  if (typeof manual === 'number' && manual >= 1 && manual <= maxSemester) {
    const ord = formatOrdinal(manual);
    return {
      mode: 'manual',
      semesterNumber: manual,
      isGraduated: false,
      shortLabel: `${ord} Sem`,
      fullLabel: `${ord} Semester`,
      hyphenLabel: `${ord}-semester`,
      nextAdvanceDate: null,
    };
  }

  // 2. Automatic progression based on months elapsed since baseDate
  const now = nowInput instanceof Date ? nowInput : new Date(nowInput);
  let elapsedSemesters = 0;

  if (autoAdvance && now >= validBaseDate) {
    const monthDiff =
      (now.getFullYear() - validBaseDate.getFullYear()) * 12 +
      (now.getMonth() - validBaseDate.getMonth()) -
      (now.getDate() < validBaseDate.getDate() ? 1 : 0);
    elapsedSemesters = Math.max(0, Math.floor(monthDiff / monthsPerSemester));
  }

  const rawSemester = baseSemester + elapsedSemesters;

  if (graduateAfterMax && rawSemester > maxSemester) {
    return {
      mode: 'auto',
      semesterNumber: maxSemester,
      isGraduated: true,
      shortLabel: 'BIM Graduate',
      fullLabel: 'BIM Graduate',
      hyphenLabel: 'BIM graduate',
      nextAdvanceDate: null,
    };
  }

  const clamped = Math.min(maxSemester, rawSemester);
  const ord = formatOrdinal(clamped);
  const nextStepMonths = (clamped - baseSemester + 1) * monthsPerSemester;
  const nextDateObj = clamped < maxSemester || graduateAfterMax ? addMonths(validBaseDate, nextStepMonths) : null;

  return {
    mode: 'auto',
    semesterNumber: clamped,
    isGraduated: false,
    shortLabel: `${ord} Sem`,
    fullLabel: `${ord} Semester`,
    hyphenLabel: `${ord}-semester`,
    nextAdvanceDate: nextDateObj
      ? nextDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : null,
  };
}

export function loadStoredOverrides() {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function saveStoredOverrides(overrides) {
  try {
    if (!overrides) {
      window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

function replaceSemesterToken(text, semState) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/\{semesterFull\}/g, semState.fullLabel)
    .replace(/\{semesterShort\}/g, semState.shortLabel)
    .replace(/\{semesterHyphen\}/g, semState.hyphenLabel);
}

/**
 * Merges base defaults + saved custom overrides + live auto-computed semester state
 * so every section in the UI updates automatically when semester progresses or user edits details.
 */
export function resolvePortfolioData(baseData, overrides = null, previewNow = new Date()) {
  const custom = overrides || {};

  const bimSchedule = {
    ...baseData.bimSchedule,
    ...(custom.bimSchedule || {}),
  };

  const semesterState = computeSemesterState(bimSchedule, previewNow);

  const personalInfo = {
    ...baseData.personalInfo,
    ...(custom.personalInfo || {}),
    currentSemester: semesterState.fullLabel,
    currentSemesterShort: semesterState.shortLabel,
  };
  personalInfo.heroSummary = replaceSemesterToken(personalInfo.heroSummary, semesterState);

  const rawParagraphs =
    Array.isArray(custom.aboutParagraphs) && custom.aboutParagraphs.length > 0
      ? custom.aboutParagraphs
      : baseData.aboutData.paragraphs;

  const aboutData = {
    ...baseData.aboutData,
    paragraphs: rawParagraphs.map((p) => replaceSemesterToken(p, semesterState)),
  };

  // Semester Tracker (1st through 8th Semester) dynamically synced with current semester
  const customResults = custom.semesterResults || {};
  const semesterRecords = Array.from({ length: 8 }, (_, idx) => {
    const semNum = idx + 1;
    const ord = formatOrdinal(semNum);
    const defaultEntry = baseData.semesterDefaults?.[semNum] || {};
    const overrideEntry = customResults[semNum] || {};

    let status = 'Upcoming';
    if (semesterState.isGraduated || semNum < semesterState.semesterNumber) {
      status = 'Completed';
    } else if (semNum === semesterState.semesterNumber) {
      status = 'Current';
    }

    const resultText =
      overrideEntry.result !== undefined
        ? overrideEntry.result
        : defaultEntry.result || (status === 'Current' ? 'In Progress' : status === 'Completed' ? 'Completed' : 'Upcoming');

    return {
      semester: semNum,
      name: `${ord} Semester`,
      shortName: `${ord} Sem`,
      status,
      result: resultText,
      highlight: overrideEntry.highlight ?? defaultEntry.highlight ?? status === 'Current',
    };
  });

  const academicData = {
    highlights: baseData.academicData.highlights.map((item) => ({
      ...item,
      value: replaceSemesterToken(item.value, semesterState),
      detail: replaceSemesterToken(item.detail, semesterState),
    })),
    timeline: [
      ...baseData.academicData.timeline.map((entry) => ({
        ...entry,
        period: replaceSemesterToken(entry.period, semesterState),
        title: replaceSemesterToken(entry.title, semesterState),
        description: replaceSemesterToken(entry.description, semesterState),
      })),
      ...(Array.isArray(custom.extraMilestones) ? custom.extraMilestones : []),
    ],
    distinctionsPanel: {
      ...baseData.academicData.distinctionsPanel,
      cards: baseData.academicData.distinctionsPanel.cards.map((card) => ({
        ...card,
        title: replaceSemesterToken(card.title, semesterState),
        detail: replaceSemesterToken(card.detail, semesterState),
      })),
    },
    semesterRecords,
  };

  const sampleProjects =
    Array.isArray(custom.sampleProjects) && custom.sampleProjects.length > 0
      ? custom.sampleProjects
      : baseData.sampleProjects;

  const extraSkills = Array.isArray(custom.extraSkills) ? custom.extraSkills : [];
  const skillCategories = baseData.skillCategories.map((cat) => {
    if (cat.id !== 'other' || extraSkills.length === 0) return cat;
    const filteredBase = cat.skills.filter((s) => s.name !== '[Add Custom Skill]');
    return {
      ...cat,
      skills: [
        ...filteredBase,
        ...extraSkills.map((name) => ({
          name,
          iconKey: 'default',
          note: 'Custom added skill',
        })),
      ],
    };
  });

  const achievementsSummary = [
    ...baseData.achievementsSummary,
    ...(Array.isArray(custom.extraAchievements) ? custom.extraAchievements : []),
  ];

  return {
    bimSchedule,
    semesterState,
    personalInfo,
    aboutData,
    academicData,
    sampleProjects,
    skillCategories,
    featuredProject: {
      ...baseData.featuredProject,
      ...(custom.featuredProject || {}),
    },
    achievementsSummary,
    certificateShowcase: baseData.certificateShowcase,
  };
}
