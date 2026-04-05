import React from 'react';
import styles from '../styles/GenerateButton.module.css';

/**
 * GenerateButton Component
 * Button with loading state, ripple effect, and smooth interactions
 */
function GenerateButton({ onClick, isLoading, disabled, hasProject }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${styles.button} ${isLoading ? styles.loading : ''} ${
        hasProject ? styles.hasProject : ''
      }`}
      type="button"
      aria-label="Generate project"
    >
      <span className={styles.buttonContent}>
        {isLoading ? (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            <span className={styles.loadingText}>Generating...</span>
          </>
        ) : (
          <>
            <span className={styles.buttonIcon}>⇗</span>
            <span className={styles.buttonText}>Generate Project</span>
          </>
        )}
      </span>
      <span className={styles.ripple} aria-hidden="true" />
    </button>
  );
}

export default GenerateButton;
