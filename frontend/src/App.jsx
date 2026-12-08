
import { useState } from 'react';
import './App.css';

const roles = {
  'Frontend Developer': {
    HTML: 4, CSS: 4, JavaScript: 4, React: 3, SQL: 1,
  },
  'Python Developer': {
    Python: 4, SQL: 3, 'Problem Solving': 4, JavaScript: 1, React: 1,
  },
  'Data Analyst': {
    Excel: 4, SQL: 4, Python: 3, 'Problem Solving': 3, Communication: 3,
  },
};

const initialSkills = {
  HTML: 2,
  CSS: 2,
  JavaScript: 2,
  React: 1,
  Python: 2,
  SQL: 2,
  Excel: 2,
  'Problem Solving': 3,
  Communication: 3,
};

function App() {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('BBA(CA)');
  const [role, setRole] = useState('Python Developer');
  const [skills, setSkills] = useState(initialSkills);
  const [showResult, setShowResult] = useState(false);

  const requirements = roles[role];
  const skillNames = Object.keys(requirements);

  const totalScore = skillNames.reduce(
    (total, skill) => total + Math.min(skills[skill], requirements[skill]),
    0
  );

  const maximumScore = skillNames.reduce(
    (total, skill) => total + requirements[skill],
    0
  );

  const matchScore = Math.round((totalScore / maximumScore) * 100);

  const gaps = skillNames
    .map((skill) => ({
      name: skill,
      current: skills[skill],
      required: requirements[skill],
      gap: Math.max(0, requirements[skill] - skills[skill]),
    }))
    .filter((skill) => skill.gap > 0)
    .sort((a, b) => b.gap - a.gap);

  function updateSkill(skill, value) {
    setSkills((previous) => ({
      ...previous,
      [skill]: Number(value),
    }));
    setShowResult(false);
  }

  function analyzeProfile(event) {
    event.preventDefault();
    setShowResult(true);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Career<span>IQ</span></div>
        <p className="side-label">MENU</p>
        <div className="nav-item active">▦ Dashboard</div>
        <div className="nav-item">◉ Skill Assessment</div>
        <div className="nav-item">◎ Career Roadmap</div>
        <div className="sidebar-bottom">Smart Career Intelligence</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">CAMPUS CAREER INTELLIGENCE</p>
            <h1>Career Dashboard</h1>
          </div>
          <div className="profile-icon">CI</div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow light">YOUR FUTURE STARTS HERE</p>
            <h2>Build skills. Discover opportunities.</h2>
            <p>Assess your skills and find the right career path.</p>
          </div>
          <div className="welcome-symbol">✦</div>
        </section>

        <form onSubmit={analyzeProfile}>
          <section className="panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">01 / YOUR DETAILS</p>
                <h2>Student Profile</h2>
              </div>
              <span className="step-tag">Profile</span>
            </div>

            <div className="form-grid">
              <label>
                Student Name
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setShowResult(false);
                  }}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label>
                Course
                <select value={course} onChange={(e) => setCourse(e.target.value)}>
                  <option>BBA(CA)</option>
                  <option>BCA</option>
                  <option>BSc IT</option>
                  <option>BCom</option>
                  <option>MCA</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="full-width">
                Career Role
                <select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setShowResult(false);
                  }}
                >
                  {Object.keys(roles).map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          <section className="panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / RATE YOURSELF</p>
                <h2>Skill Assessment</h2>
                <p className="muted">Rate your current level from 0 to 5.</p>
              </div>
              <span className="step-tag">Skills</span>
            </div>

            <div className="skills-grid">
              {Object.keys(initialSkills).map((skill) => (
                <label className="skill-row" key={skill}>
                  <span>{skill}</span>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={skills[skill]}
                    onChange={(e) => updateSkill(skill, e.target.value)}
                  />
                  <strong>{skills[skill]}/5</strong>
                </label>
              ))}
            </div>

            <button className="analyze-button" type="submit">
              Analyze My Career Fit →
            </button>
          </section>
        </form>

        {showResult && (
          <section className="panel results">
            <p className="eyebrow">03 / YOUR ANALYSIS</p>
            <h2>Career Analysis</h2>
            <p className="muted">
              {name} · {course} · {role}
            </p>

            <div className="score-card">
              <div className="score-number">{matchScore}%</div>
              <div>
                <h3>Career Match Score</h3>
                <p>
                  Your current skills match {matchScore}% of the selected role's
                  required skill levels.
                </p>
              </div>
            </div>

            <h3 className="gap-title">Your Skill Gaps</h3>
            {gaps.length === 0 ? (
              <p>Great! You meet the listed skill requirements for this role.</p>
            ) : (
              gaps.map((item) => (
                <div className="gap-row" key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>Current: {item.current}/5 · Required: {item.required}/5</p>
                  </div>
                  <span className="gap-badge">Gap: {item.gap}</span>
                </div>
              ))
            )}

            <h3 className="gap-title">Suggested Next Steps</h3>
            <ol className="roadmap">
              {gaps.slice(0, 3).map((item) => (
                <li key={item.name}>
                  Improve <strong>{item.name}</strong> from {item.current}/5 to
                  {` ${item.required}/5`} through practice and projects.
                </li>
              ))}
              {gaps.length === 0 && (
                <li>Build a practical project and prepare for interviews.</li>
              )}
            </ol>
          </section>
        )}

        <footer>CareerIQ · Smarter career decisions for students</footer>
      </main>
    </div>
  );
}

export default App;
