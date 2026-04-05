import React from 'react';
import styles from '../styles/StepList.module.css';

/**
 * StepList Component
 * Displays project steps with animated numbering and checkmarks
 */
function StepList({ steps }) {
  const [completedSteps, setCompletedSteps] = React.useState(new Set());

  const toggleStepCompletion = (index) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedSteps(newCompleted);
  };

  return (
    <div className={styles.stepsContainer}>
      <div className={styles.stepsHeader}>
        <h3 className={styles.stepsTitle}>⬚ Step-by-Step Tasks</h3>
        <span className={styles.stepCount}>
          {steps.length} steps
        </span>
      </div>

      <div className={styles.stepsList}>
        {steps.map((step, index) => (
          <div
            key={index}
            className={`${styles.stepItem} ${
              completedSteps.has(index) ? styles.completed : ''
            }`}
            style={{
              animationDelay: `${index * 80}ms`
            }}
          >
            <button
              className={styles.stepButton}
              onClick={() => toggleStepCompletion(index)}
              type="button"
              aria-label={`Toggle step ${index + 1}`}
            >
              <div className={styles.stepNumber}>
                {completedSteps.has(index) ? (
                  <span className={styles.checkmark}>✓</span>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
            </button>

            <div className={styles.stepContent}>
              <p className={styles.stepText}>{step}</p>
            </div>

            {index < steps.length - 1 && (
              <div className={styles.stepConnector} />
            )}
          </div>
        ))}
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{
            width: `${(completedSteps.size / steps.length) * 100}%`
          }}
        />
      </div>

      <p className={styles.progressText}>
        Progress: {completedSteps.size} of {steps.length} tasks completed
      </p>
    </div>
  );
}

export default StepList;
