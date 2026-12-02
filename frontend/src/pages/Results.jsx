
import { useLocation, useNavigate, Link } from 'react-router-dom';
import '../App.css';

function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const resumeName = location.state?.resumeName;
  const resumeText = location.state?.resumeText;
  const backendResponse = location.state?.backendResponse;

  let analysis = null;
  let analysisError = false;

  try {
    const cleanResponse = backendResponse
      ?.replace(/```json|```/gi, '')
      .trim();

    if (cleanResponse) {
      analysis = JSON.parse(cleanResponse);
    } else {
      analysisError = true;
    }
  } catch (error) {
    console.error('Unable to parse AI response:', error);
    analysisError = true;
  }

  const score =
    Number.isFinite(analysis?.score)
      ? Math.min(100, Math.max(0, analysis.score))
      : 0;

  if (!resumeName) {
    return (
      <div className="app">
        <h2>No resume data found.</h2>
        <button className="analyze-btn" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">ResumeAI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/">Resume Analyzer</Link>
        </div>

        <button className="nav-btn" onClick={() => navigate('/')}>
          Get Started
        </button>
      </nav>

      <section className="results">
        <h2>Resume Analysis Results</h2>

        <h3>Resume uploaded successfully!</h3>
        <p>Resume Name: {resumeName}</p>

        {/* Overall AI Feedback */}
        <div className="extracted-text">
          <h3>AI Resume Analysis</h3>

          {analysisError ? (
            <p className="error-message">
              Unable to display AI analysis. Please try again.
            </p>
          ) : (
            <p>{analysis?.overallFeedback || 'No feedback available.'}</p>
          )}
        </div>

        {/* Resume Score */}
        <h3 className="score-title">Your Resume Score</h3>

        <div
          className="score-circle"
          style={{
            background: `conic-gradient(#16a34a 0% ${score}%, #e5e7eb ${score}% 100%)`
          }}
        >
          <span>{analysis ? score : '--'}</span>
          <small>/100</small>
        </div>

        {/* Extracted Resume Text */}
        {resumeText && (
          <details className="extracted-text">
            <summary>View Extracted Resume Text</summary>
            <p>{resumeText}</p>
          </details>
        )}

        {/* AI Suggestions */}
        <h3>AI Suggestions to Improve Your Resume</h3>

        <div className="suggestions-list">
          {analysis?.suggestions?.length > 0 ? (
            analysis.suggestions.map((suggestion, index) => (
              <div className="suggestion-card" key={index}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{suggestion}</p>
              </div>
            ))
          ) : (
            <p>No suggestions available.</p>
          )}
        </div>

        {/* Resume Strengths */}
        <h3>Resume Strengths</h3>

        <div className="suggestions-list">
          {analysis?.strengths?.length > 0 ? (
            analysis.strengths.map((strength, index) => (
              <div className="suggestion-card" key={index}>
                <span>✓</span>
                <p>{strength}</p>
              </div>
            ))
          ) : (
            <p>No strengths available.</p>
          )}
        </div>

        {/* Skills to Improve */}
        <h3>Skills to Improve</h3>

        <div className="suggestions-list">
          {analysis?.missingSkills?.length > 0 ? (
            analysis.missingSkills.map((skill, index) => (
              <div className="suggestion-card" key={index}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{skill}</p>
              </div>
            ))
          ) : (
            <p>No missing skills identified.</p>
          )}
        </div>

        <button className="remove-btn" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </section>
    </div>
  );
}

export default Results;
