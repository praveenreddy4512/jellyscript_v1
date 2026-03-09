import { useEffect, useMemo, useState } from 'react'
import './App.css'

import { javascriptTrack } from './data/javascript'
import { reactTrack } from './data/react'
import { 
  quizQuestions, 
  realWorldProjects, 
  quickTips, 
  funMessages 
} from './data/extras'

const learningTracks = {
  js: javascriptTrack,
  react: reactTrack
}

// Cookie Helpers
function setCookie(cname, cvalue, exdays) {
  const d = new Date()
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000)
  let expires = 'expires=' + d.toUTCString()
  document.cookie = cname + '=' + cvalue + ';' + expires + ';path=/'
}

function getCookie(cname) {
  let name = cname + '='
  let decodedCookie = decodeURIComponent(document.cookie)
  let ca = decodedCookie.split(';')
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i]
    while (c.charAt(0) == ' ') {
      c = c.substring(1)
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length)
    }
  }
  return ''
}

function App() {
  const [activeTrackKey, setActiveTrackKey] = useState('js')
  
  // Track has categories now. Get all flat lessons for easy counting/finding.
  const activeTrackCategories = learningTracks[activeTrackKey]
  const allLessons = useMemo(() => {
    return activeTrackCategories.flatMap(cat => cat.lessons)
  }, [activeTrackCategories])

  const [activeLessonId, setActiveLessonId] = useState(allLessons[0].id)
  
  // Cookie states
  const [completedLessons, setCompletedLessons] = useState({})
  const [quizScore, setQuizScore] = useState(0)

  // Load from cookies on mount
  useEffect(() => {
    const savedLessons = getCookie('learning_completed')
    if (savedLessons) {
      try {
        setCompletedLessons(JSON.parse(savedLessons))
      } catch (e) {
        // ignore
      }
    }
    const savedScore = getCookie('learning_score')
    if (savedScore) {
      setQuizScore(Number(savedScore))
    }
  }, [])

  // Save lessons back to cookie when changed
  useEffect(() => {
    if (Object.keys(completedLessons).length > 0) {
      setCookie('learning_completed', JSON.stringify(completedLessons), 30)
    }
  }, [completedLessons])

  // Save score back to cookie when changed
  useEffect(() => {
    setCookie('learning_score', String(quizScore), 30)
  }, [quizScore])

  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [quizFeedback, setQuizFeedback] = useState('')

  const [funIndex, setFunIndex] = useState(0)

  const [practiceCode, setPracticeCode] = useState('')
  const [practiceOutput, setPracticeOutput] = useState('Run your code to see magic here...')
  const [practiceStatus, setPracticeStatus] = useState('')
  const [showSolution, setShowSolution] = useState(false)

  // Reset lesson selection when track changes
  useEffect(() => {
    const newLessons = learningTracks[activeTrackKey].flatMap(cat => cat.lessons)
    setActiveLessonId(newLessons[0].id)
  }, [activeTrackKey])

  const selectedLesson = useMemo(
    () => allLessons.find((lesson) => lesson.id === activeLessonId) ?? allLessons[0],
    [allLessons, activeLessonId],
  )

  const completedCount = useMemo(
    () => allLessons.filter((lesson) => completedLessons[lesson.id]).length,
    [allLessons, completedLessons],
  )

  const progressPercent = Math.round((completedCount / allLessons.length) * 100) || 0
  const question = quizQuestions[questionIndex]

  // Sync sandbox with the newly selected lesson's practice object
  useEffect(() => {
    if (selectedLesson.practice) {
      setPracticeCode(selectedLesson.practice.starterCode)
    } else {
      setPracticeCode('// No practice available for this lesson.')
    }
    setPracticeOutput('Run your code to see magic here...')
    setPracticeStatus('')
    setShowSolution(false)
  }, [selectedLesson])

  const toggleLessonDone = (lessonId) => {
    setCompletedLessons((prev) => {
      const nextState = { ...prev, [lessonId]: !prev[lessonId] }
      if (Object.keys(nextState).every(k => !nextState[k])) {
        setCookie('learning_completed', JSON.stringify(nextState), 30)
      }
      return nextState
    })
  }

  const evaluateQuizAnswer = () => {
    if (!selectedAnswer) {
      setQuizFeedback('Bruh, pick an answer first! 🤨')
      return
    }

    if (selectedAnswer === question.answer) {
      setQuizScore((prev) => prev + 10) 
      setQuizFeedback(`NAILED IT! ✅ ${question.explain}`)
      return
    }

    setQuizFeedback(`Oof, wrong! ❌ ${question.explain}`)
  }

  const nextQuestion = () => {
    setSelectedAnswer('')
    setQuizFeedback('')
    setQuestionIndex((prev) => (prev + 1) % quizQuestions.length)
  }

  const runPracticeCode = () => {
    const logs = []
    const fakeConsole = {
      log: (...args) => {
        const line = args
          .map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg)))
          .join(' ')
        logs.push(line)
      },
    }

    try {
      const userFunction = new Function('console', practiceCode)
      userFunction(fakeConsole)

      const outputText = logs.length ? logs.join('\\n') : '(Nothing printed. Did you use console.log?)'
      setPracticeOutput(outputText)

      const passed = outputText.includes(selectedLesson.practice.expectedOutput)
      setPracticeStatus(
        passed
          ? 'AWESOME! 🎊 The computer did exactly what you wanted!'
          : `Hmm... 🤔 Expected it to contain: ${selectedLesson.practice.expectedOutput}. Try again!`,
      )
    } catch (error) {
      setPracticeOutput(error.message)
      setPracticeStatus('💥 BOOM! The code blew up. Check the error message above to fix it.')
    }
  }

  const resetPracticeCode = () => {
    if (selectedLesson.practice) {
      setPracticeCode(selectedLesson.practice.starterCode)
    }
    setPracticeOutput('Clean slate! Write again.')
    setPracticeStatus('')
    setShowSolution(false)
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="badge">🚀 Noob to Ninja</p>
          <h1 className="site-brand" style={{ fontSize: "4rem", marginBottom: "0.5rem", letterSpacing: "-2px" }}>Jelly Script 🍮</h1>
          <h2>The Ultimate JS & React Learning Platform!</h2>
          <p className="hero-subtext">
            No big boring words here. Just code, giggles, and fun examples.
          </p>

          <div className="tip-row">
            {quickTips.map((tip) => (
              <span key={tip} className="tip-chip">
                {tip}
              </span>
            ))}
          </div>
        </div>

        <div className="stats-card">
          <h3>🏆 Your Progress (Saved!)</h3>
          <p>
            Tackling: <strong>{activeTrackKey === 'js' ? '🍦 JavaScript' : '⚛️ React JS'}</strong>
          </p>
          <p>
            Badges Earned: <strong>{completedCount}</strong> / {allLessons.length}
          </p>
          <div className="progress-wrap" aria-label="Learning progress">
            <div className="progress-bar" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="progress-text">{progressPercent}% BIG BRAIN 🧠</p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>1) Learn Fun Topics 📖</h2>
          <div className="track-buttons" role="group" aria-label="Track switcher">
            <button
              className={activeTrackKey === 'js' ? 'track active' : 'track'}
              onClick={() => setActiveTrackKey('js')}
            >
              JavaScript
            </button>
            <button
              className={activeTrackKey === 'react' ? 'track active' : 'track'}
              onClick={() => setActiveTrackKey('react')}
            >
              React JS
            </button>
          </div>
        </div>

        <div className="curriculum-layout">
          <aside className="lesson-list" aria-label="Lesson list">
            {activeTrackCategories.map((categoryGroup) => (
              <div key={categoryGroup.category}>
                <div className="category-header">{categoryGroup.category}</div>
                {categoryGroup.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    className={activeLessonId === lesson.id ? 'lesson-item active' : 'lesson-item'}
                    onClick={() => setActiveLessonId(lesson.id)}
                  >
                    <span>{completedLessons[lesson.id] ? '✅' : '🔴'} {lesson.title}</span>
                    <small>Level: {lesson.level}</small>
                  </button>
                ))}
              </div>
            ))}
          </aside>

          <article className="lesson-detail">
            <h3>{selectedLesson.title}</h3>
            <p>
              <strong>🤔 Why care?</strong> {selectedLesson.why}
            </p>
            <p>
              <strong>🌍 True Story:</strong> {selectedLesson.realWorld}
            </p>

            <div>
              <h4>Big Brain Points 🧠</h4>
              <ul>
                {selectedLesson.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {selectedLesson.walkthrough && (
              <div>
                <h4>Baby Steps 👶</h4>
                <ol>
                  {selectedLesson.walkthrough.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            <div>
              <h4>💻 Cool Code Sample</h4>
              <pre className="snippet">{selectedLesson.explainedCode}</pre>
            </div>

            <hr style={{ margin: '2rem 0', borderColor: 'var(--border)' }} />

            <div className="embedded-practice">
              <div className="practice-topbar">
                <h4>🛠️ Practice This Concept!</h4>
                {selectedLesson.practice?.hint && (
                  <span className="hint-pill">Psst! 🤫 Hint: {selectedLesson.practice.hint}</span>
                )}
              </div>

              {selectedLesson.practice ? (
                <div className="challenge-card">
                  <p>{selectedLesson.practice.instructions}</p>
                  <p>
                    <strong>🎯 Goal output:</strong> {selectedLesson.practice.expectedOutput}
                  </p>
                </div>
              ) : (
                <div className="challenge-card">
                  <p>No practice challenge available for this specific topic.</p>
                </div>
              )}

              <textarea
                className="code-editor"
                value={practiceCode}
                onChange={(event) => setPracticeCode(event.target.value)}
                spellCheck={false}
                aria-label="Live practice editor"
              />

              <div className="quiz-actions" style={{ marginBottom: "1rem" }}>
                <button onClick={runPracticeCode}>▶️ RUN IT!</button>
                <button onClick={resetPracticeCode}>🗑️ Trash it</button>
                <button onClick={() => setShowSolution((prev) => !prev)}>
                  {showSolution ? '🙈 Hide Secrets' : '👀 Cheat Mode O_O'}
                </button>
              </div>

              {showSolution && selectedLesson.practice ? (
                <pre className="snippet">{selectedLesson.practice.solution}</pre>
              ) : null}

              <div className="output-box">
                <p>
                  <strong>🖥️ The Computer Says:</strong>
                </p>
                <pre>{practiceOutput}</pre>
              </div>

              <p className="feedback" style={{ marginBottom: "2rem" }}>
                {practiceStatus || 'Click RUN IT to unleash the code.'}
              </p>
            </div>

            <button onClick={() => toggleLessonDone(selectedLesson.id)} style={{ width: "100%", padding: "1rem", fontSize: "1.2rem", backgroundColor: completedLessons[selectedLesson.id] ? "#FF90E8" : "#A6FAFF" }}>
              {completedLessons[selectedLesson.id] ? 'Nah, I literally forgot this (Unmark)' : 'Got it Boss! (Mark as Done)'}
            </button>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>2) Quick Quiz! (Don't panic) 😅</h2>
        <p className="question">{question.question}</p>

        <div className="options">
          {question.options.map((option) => (
            <button
              key={option}
              className={selectedAnswer === option ? 'option selected' : 'option'}
              onClick={() => setSelectedAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="quiz-actions">
          <button onClick={evaluateQuizAnswer}>Am I Right?</button>
          <button onClick={nextQuestion}>Next Question Plz</button>
        </div>

        <p className="feedback">{quizFeedback || 'Pick an answer and see if you are a genius!'}</p>
        <p className="score">⭐ Total Swag Points: {quizScore}</p>
      </section>

      <section className="panel">
        <h2>3) Real World Madness 🏭</h2>
        <div className="project-grid">
          {realWorldProjects.map((project) => (
            <article key={project.title} className="example-card">
              <h3>{project.title}</h3>
              <p>
                <strong>🛠 Tools:</strong> {project.stack}
              </p>
              <p>
                <strong>🔥 The Issue:</strong> {project.problem}
              </p>
              <p>
                <strong>👷 How we fix it:</strong>
              </p>
              <ul>
                {project.implementation.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
              <p>
                <strong>🎉 Winner:</strong> {project.outcome}
              </p>
            </article>
          ))}
        </div>
      </section>



      <section className="panel fun-zone">
        <h2>4) Chill Zone 🧸</h2>
        <p>{funMessages[funIndex]}</p>
        <button onClick={() => setFunIndex((prev) => (prev + 1) % funMessages.length)}>
          Gib MORE Funny Plz
        </button>
      </section>
    </main>
  )
}

export default App
