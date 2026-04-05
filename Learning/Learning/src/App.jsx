import SkillInput from './components/SkillInput';
import GenerateButton from './components/GenerateButton';
import ProjectCard from './components/ProjectCard';
import { useProjectGenerator } from './hooks/useProjectGenerator';
import './App.css'

function App() {
  const { skill, project, isLoading, error, generateProject, updateSkill, reset } =
    useProjectGenerator();

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      generateProject();
    }
  };

  return (
    <div className="app">
      {/* Background */}
      <div className="backgroundGradient"></div>

      {/* Main Container */}
      <main className="container">
        {/* Header */}
        <header className="header">
          <div className="headerContent">
            <h1 className="title">
              <span className="titleIcon">▶</span>
              <span>Skill to Project Generator</span>
            </h1>
            <p className="subtitle">
              Convert passive learning into active building. Generate project ideas in seconds.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <section className="content">
          {!project ? (
            <div className="inputSection">
              <SkillInput
                value={skill}
                onChange={(e) => updateSkill(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
              />

              {error && (
                <div className="errorMessage" role="alert">
                  <span className="errorIcon">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              <GenerateButton
                onClick={generateProject}
                isLoading={isLoading}
                disabled={!skill.trim() || isLoading}
                hasProject={!!project}
              />

              {/* Features Section */}
              <div className="featuresSection">
                <div className="featureCard">
                  <span className="featureIcon">◆</span>
                  <h3>Smart Generation</h3>
                  <p>AI-powered project ideas tailored to your skill</p>
                </div>
                <div className="featureCard">
                  <span className="featureIcon">≡</span>
                  <h3>Structured Learning</h3>
                  <p>5-7 actionable steps to guide your journey</p>
                </div>
                <div className="featureCard">
                  <span className="featureIcon">◎</span>
                  <h3>Real-World Focus</h3>
                  <p>Build projects that matter and look great</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="projectSection">
              <ProjectCard project={project} onReset={reset} />
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>
            Built with <span className="heartIcon">♥</span> to help you learn by building
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
