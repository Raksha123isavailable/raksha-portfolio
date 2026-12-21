import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import { skillCategories as defaultSkillCategories } from '../data/portfolioData';
import { TechIcon } from './TechIcon';
import './Skills.css';

const marqueeStack = [
  { name: 'React.js', iconKey: 'react' },
  { name: 'Python', iconKey: 'python' },
  { name: 'Django / Flask', iconKey: 'django' },
  { name: 'JavaScript', iconKey: 'javascript' },
  { name: 'Java', iconKey: 'java' },
  { name: 'PHP', iconKey: 'php' },
  { name: 'C', iconKey: 'c' },
  { name: 'HTML', iconKey: 'html' },
  { name: 'CSS', iconKey: 'css' },
  { name: 'MySQL', iconKey: 'mysql' },
  { name: 'SQLite', iconKey: 'sqlite' },
  { name: 'Git', iconKey: 'git' },
  { name: 'GitHub', iconKey: 'github' },
  { name: 'VS Code', iconKey: 'vscode' },
  { name: 'XAMPP', iconKey: 'xampp' },
];

const skillContexts = {
  C: 'Used in BIM foundational programming coursework for structured logic, pointers, and algorithms.',
  Java: 'Applied in object-oriented programming concepts, classes, inheritance, and structured problem-solving.',
  PHP: 'Used for server-side web scripting and connecting dynamic forms to MySQL databases via XAMPP.',
  Python: 'Powering backend logic in the Community Issue Tracker and scripting practical web solutions.',
  JavaScript: 'Used for interactive UI state, client-side validation, and dynamic React.js applications.',
  HTML: 'Semantic page structure and accessible web document markup across all web projects.',
  CSS: 'Modern responsive grids, custom animations, 3D transforms, and clean styling without bloat.',
  'React.js': 'Component-driven frontend architecture used in this portfolio and the Community Issue Tracker.',
  'Django / Flask': 'Python web frameworks explored for routing, templates, and RESTful backend workflows.',
  MySQL: 'Relational database design, normalized tables, and SQL queries using XAMPP / phpMyAdmin.',
  SQLite: 'Lightweight relational SQL database powering persistent complaint records in Community Issue Tracker.',
  'Visual Studio Code': 'Primary IDE for full-stack development, extensions, debugging, and project organization.',
  Git: 'Version control for tracking commits, branches, and iterative code improvements.',
  GitHub: 'Hosting source repositories and collaborating on code (@Raksha123isavailable).',
  XAMPP: 'Local Apache and MySQL environment for developing and testing PHP-based database projects.',
  'Relational DB Design': 'Designing normalized tables, keys, and efficient SQL queries for real-world systems.',
  'Responsive UI': 'Crafting adaptive layouts that feel clean on phones, tablets, and desktops.',
  'OOP Concepts': 'Structuring maintainable modules with encapsulation, inheritance, and clean abstractions.',
  '[Add Custom Skill]': 'Editable slot in src/data/portfolioData.js for new technologies you learn.',
};

export function Skills({ skillCategories = defaultSkillCategories }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState('React.js');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">
            <Cpu size={14} />
            <span>03 / Technical Stack</span>
          </span>
          <h2 className="section-title">
            Interactive 3D <span className="gradient-text">Skills Showcase</span>
          </h2>
          <p className="section-subtitle">
            Click any skill card below to inspect where I apply it across my BIM coursework and
            practical software builds.
          </p>
        </motion.div>

        {/* Continuous Animated Tech Stack Marquee */}
        <div className="marquee-shell" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeStack, ...marqueeStack].map((item, idx) => (
              <div key={`${item.name}-${idx}`} className="marquee-pill">
                <TechIcon iconKey={item.iconKey} size={18} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`filter-tab ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Interactive Skill Spotlight Banner */}
        <motion.div
          key={activeSkill}
          className="skill-spotlight-banner card"
          initial={{ opacity: 0.6, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="spotlight-label">
            <Sparkles size={15} />
            <span>Selected Stack Insight</span>
          </div>
          <div className="spotlight-body">
            <strong>{activeSkill}</strong>
            <p>{skillContexts[activeSkill] || 'Applied across academic and practical development.'}</p>
          </div>
        </motion.div>

        <div className="skills-categories-grid">
          {visibleCategories.map((category, catIdx) => (
            <motion.article
              key={category.id}
              className="skill-category-card card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: catIdx * 0.04 }}
            >
              <div className="skill-category-header">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <div className="skills-items-grid">
                {category.skills.map((skill) => {
                  const isActive = activeSkill === skill.name;
                  return (
                    <motion.button
                      type="button"
                      key={`${category.id}-${skill.name}`}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`skill-item-card ${isActive ? 'is-selected' : ''}`}
                      onClick={() => setActiveSkill(skill.name)}
                    >
                      <div className="skill-icon-box">
                        <TechIcon iconKey={skill.iconKey} size={22} />
                      </div>
                      <div className="skill-item-text">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-note">{skill.note}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
