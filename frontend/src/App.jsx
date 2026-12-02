
import { Routes, Route, useNavigate } from 'react-router-dom';
import Results from './pages/Results.jsx';
import { useState, useEffect, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import './App.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

async function extractPDFText(file) {
  const fileData = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: fileData
  }).promise;

  let extractedText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();

    const pageText = textContent.items
      .map((item) => item.str)
      .join(' ');

    extractedText += pageText + '\n';
  }

  return extractedText;
}

function App() {
  const [resume, setResume] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [resumeText, setResumeText] = useState('');

  const navigate = useNavigate();

  const resultsRef = useRef(null);

  useEffect(() => {
    if (showResults) {
      resultsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [showResults]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">

            <nav className="navbar">
              <h2 className="logo">ResumeAI</h2>

              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#analyzer">Resume Analyzer</a>
                <a href="#about">About</a>
              </div>

              <button className="nav-btn">Get Started</button>
            </nav>

            <section className={`hero ${showResults ? 'compact' : ''}`} id="home">
              <h1>AI Resume Analyzer</h1>

              <p>
                Analyze your resume and improve your chances
                of getting your dream job.
              </p>

              <h3>Build a stronger resume with AI-powered insights.</h3>

              <label htmlFor="resume-upload" className="upload-btn">
                Upload Your Resume
              </label>

              <input
                type="file"
                id="resume-upload"
                accept=".pdf"
                style={{ display: 'none' }}
                onChange={(event) => {
                  setResume(event.target.files[0] || null);
                  setShowResults(false);
                }}
              />

              {resume && (
                <>
                  <p className="file-name">
                    Selected file: {resume.name}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() => {
                      setResume(null);
                      setShowResults(false);
                    }}
                  >
                    Remove Resume
                  </button>

                  <button
                    className="analyze-btn"
                    onClick={async () => {
                      try {
                        const text = await extractPDFText(resume);

                        const response = await fetch(
                          "http://localhost:8080/api/resume/analyze",
                          {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                              resumeText: text
                            })
                          }
                        );

                        if (!response.ok) {
                          throw new Error("Backend request failed");
                        }

                        const result = await response.text();

                        console.log("Backend response:", result);

                        navigate('/results', {
                          state: {
                            resumeName: resume.name,
                            resumeText: text,
                            backendResponse: result
                          }
                        });

                      } catch (error) {
                        console.error("Error:", error);
                        alert("Unable to analyze resume. Please try again.");
                      }
                    }}
                  >
                    Analyze Resume
                  </button>
                </>
              )}
            </section>

            {showResults && (
              <section className="results" ref={resultsRef}>
                <h2>Resume Analysis Results</h2>

                <h3>Resume uploaded successfully!</h3>

                {resumeText && (
                  <div className="extracted-text">
                    <h3>Extracted Resume Text</h3>
                    <p>{resumeText}</p>
                  </div>
                )}

                <h3 className="score-title">Your Resume Score</h3>

                <div className="score-circle">
                  <span>78</span>
                  <small>/100</small>
                </div>

                <h3>Suggestions to improve your resume:</h3>

                <div className="suggestions-list">
                  <div className="suggestion-card">
                    <span>01</span>
                    <p>Add more technical skills.</p>
                  </div>

                  <div className="suggestion-card">
                    <span>02</span>
                    <p>Improve your professional summary.</p>
                  </div>

                  <div className="suggestion-card">
                    <span>03</span>
                    <p>Add measurable achievements to your projects.</p>
                  </div>
                </div>
              </section>
            )}

          </div>
        }
      />

      <Route path="/results" element={<Results />} />
    </Routes>
  );
}

export default App;
