import { useState, useCallback } from 'react';
import { getProjectForSkill } from '../data/projectData';

/**
 * Custom hook for generating project ideas based on skills
 * Handles loading state, error handling, and project generation logic
 */
export function useProjectGenerator() {
  const [skill, setSkill] = useState('');
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * Generate project based on input skill
   */
  const generateProject = useCallback(() => {
    // Validate input
    if (!skill.trim()) {
      setError('Please enter a skill');
      return;
    }

    if (skill.trim().length < 2) {
      setError('Skill must be at least 2 characters');
      return;
    }

    // Simulate loading time for better UX
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      try {
        const generatedProject = getProjectForSkill(skill);
        
        // Validate that project was generated
        if (!generatedProject || !generatedProject.title || !generatedProject.steps) {
          throw new Error('Invalid project data received');
        }
        
        setProject(generatedProject);
        setError('');
      } catch (err) {
        console.error('Project generation error:', err);
        setError('Failed to generate project. Please try again.');
        setProject(null);
      } finally {
        setIsLoading(false);
      }
    }, 800); // Simulate API call delay
  }, [skill]);

  /**
   * Reset all states
   */
  const reset = useCallback(() => {
    setSkill('');
    setProject(null);
    setError('');
    setIsLoading(false);
  }, []);

  /**
   * Update skill input
   */
  const updateSkill = useCallback((newSkill) => {
    setSkill(newSkill);
    setError('');
  }, []);

  return {
    skill,
    project,
    isLoading,
    error,
    generateProject,
    updateSkill,
    reset
  };
}
