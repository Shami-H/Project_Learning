import React from 'react';
import StepList from './StepList';
import styles from '../styles/ProjectCard.module.css';

/**
 * ProjectCard Component
 * Displays the generated project with title, description, and steps
 * Includes copy and reset functionality
 */
function ProjectCard({ project, onReset }) {
  const [copied, setCopied] = React.useState(false);

  const copyProjectToClipboard = () => {
    const projectText = `
${project.title}

Steps:
${project.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(projectText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.card}>
        {/* Card Header */}
        <div className={styles.cardHeader}>
          <div className={styles.headerContent}>
            <h2 className={styles.projectTitle}>{project.title}</h2>
            <p className={styles.projectSubtitle}>
              ◉ Creative and practical project to master this skill
            </p>
          </div>
          <button
            onClick={onReset}
            className={styles.resetButton}
            title="Start over"
            type="button"
            aria-label="Start over"
          >
            ↻
          </button>
        </div>

        {/* Steps Section */}
        <div className={styles.cardBody}>
          <StepList steps={project.steps} />
        </div>

        {/* Card Footer */}
        <div className={styles.cardFooter}>
          <div className={styles.footerContent}>
            <span className={styles.difficultyBadge}>
              <span className={styles.badgeIcon}>★</span>
              Beginner to Intermediate
            </span>
          </div>

          <button
            onClick={copyProjectToClipboard}
            className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
            type="button"
            aria-label="Copy project to clipboard"
          >
            {copied ? (
              <>
                <span className={styles.copyIcon}>✓</span>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <span className={styles.copyIcon}>⬚</span>
                <span>Copy Project</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className={styles.encouragement}>
        <p className={styles.encouragementText}>
          ◇ <strong>Pro Tip:</strong> Start building today! Each step teaches you
          something valuable. Don't aim for perfection—aim for completion.
        </p>
      </div>
    </div>
  );
}

export default ProjectCard;
