import React from 'react';
import styles from '../styles/SkillInput.module.css';

/**
 * SkillInput Component
 * Handles user input for skill selection with focus effects and suggestions
 */
function SkillInput({ value, onChange, onKeyPress, disabled }) {
  const [suggestions, setSuggestions] = React.useState(false);

  const popularSkills = [
    'React',
    'JavaScript',
    'Python',
    'Java',
    'CSS',
    'Node.js',
    'Vue',
    'TypeScript'
  ];

  const handleFocus = () => {
    setSuggestions(true);
  };

  const handleBlur = () => {
    setTimeout(() => setSuggestions(false), 200);
  };

  const handleSuggestionClick = (skill) => {
    onChange({ target: { value: skill } });
    setSuggestions(false);
  };

  return (
    <div className={styles.inputContainer}>
      <div className={styles.labelWrapper}>
        <label htmlFor="skill-input" className={styles.label}>
          Choose Your Skill
        </label>
        <span className={styles.hint}>E.g., React, Python, JavaScript</span>
      </div>

      <div className={styles.inputWrapper}>
        <input
          id="skill-input"
          type="text"
          value={value}
          onChange={onChange}
          onKeyPress={onKeyPress}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          placeholder="Enter a skill to generate project ideas..."
          className={styles.input}
          aria-label="Enter skill"
          autoComplete="off"
        />
        <div className={styles.inputBorder} />
      </div>

      {suggestions && !value && (
        <div className={styles.suggestionsBox}>
          <p className={styles.suggestionsTitle}>Popular Skills:</p>
          <div className={styles.suggestionsList}>
            {popularSkills.map((skill) => (
              <button
                key={skill}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSuggestionClick(skill);
                }}
                className={styles.suggestionItem}
                type="button"
              >
                <span className={styles.suggestionIcon}>◆</span>
                {skill}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillInput;
