
import React, { useState, useEffect, useCallback } from 'react';
import { Difficulty, Question, QuizSession, QuizResult, RevisionScheduleItem } from './types';
import { generateQuiz, generateRevisionSchedule, getMotivationalFeedback } from './services/geminiService';
import QuizCard from './components/QuizCard';
import RevisionSchedule from './components/RevisionSchedule';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<QuizSession | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [schedule, setSchedule] = useState<RevisionScheduleItem[]>([]);
  const [feedback, setFeedback] = useState('');

  const startQuiz = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    setSchedule([]);
    setFeedback('');
    
    try {
      const questions = await generateQuiz(topic, difficulty);
      if (questions.length > 0) {
        setSession({
          topic,
          difficulty,
          questions,
          currentQuestionIndex: 0,
          userAnswers: [],
          isComplete: false
        });
      } else {
        alert("Couldn't generate quiz. Please try a different topic.");
      }
    } catch (error) {
      console.error(error);
      alert("Error generating quiz. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setTimeout(() => {
      if (session) {
        const nextAnswers = [...session.userAnswers, index];
        const isLastQuestion = session.currentQuestionIndex === session.questions.length - 1;

        if (isLastQuestion) {
          finishQuiz(nextAnswers);
        } else {
          setSession({
            ...session,
            userAnswers: nextAnswers,
            currentQuestionIndex: session.currentQuestionIndex + 1
          });
          setSelectedAnswer(null);
        }
      }
    }, 1500);
  };

  const finishQuiz = async (answers: number[]) => {
    if (!session) return;
    setLoading(true);

    const correctCount = session.questions.reduce((count, q, idx) => {
      return q.correctAnswerIndex === answers[idx] ? count + 1 : count;
    }, 0);

    const percentage = (correctCount / session.questions.length) * 100;
    
    // Adaptive Logic: Score < 50% -> Easy | 50-75% -> Medium | > 75% -> Hard
    let nextDiff = Difficulty.MEDIUM;
    if (percentage < 50) nextDiff = Difficulty.EASY;
    else if (percentage > 75) nextDiff = Difficulty.HARD;

    const [motivationalFeedback, revisionSchedule] = await Promise.all([
      getMotivationalFeedback(percentage),
      generateRevisionSchedule(session.topic, percentage)
    ]);

    setResult({
      score: correctCount,
      total: session.questions.length,
      percentage,
      nextRecommendedDifficulty: nextDiff,
      feedback: motivationalFeedback
    });

    setSchedule(revisionSchedule);
    setFeedback(motivationalFeedback);
    setDifficulty(nextDiff); // Auto-adapt difficulty for next time
    setSession(null);
    setLoading(false);
  };

  const reset = () => {
    setSession(null);
    setResult(null);
    setSchedule([]);
    setTopic('');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">AceIt AI</h1>
        </div>
        <p className="text-gray-500 max-w-md mx-auto">
          The smart exam prep agent that adapts to your performance.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex flex-col items-center">
        {!session && !result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Ready to test your knowledge?</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Topic or Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Photosynthesis, Ancient Rome, Python Basics..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Initial Difficulty</label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.values(Difficulty).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`py-2 px-4 rounded-lg font-semibold text-sm capitalize transition-all
                        ${difficulty === d 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={startQuiz}
                disabled={loading || !topic}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Quiz...
                  </>
                ) : 'Generate Quiz'}
              </button>
            </div>
          </div>
        )}

        {session && (
          <QuizCard
            question={session.questions[session.currentQuestionIndex]}
            questionNumber={session.currentQuestionIndex + 1}
            totalQuestions={session.questions.length}
            onAnswer={handleAnswer}
            selectedAnswer={selectedAnswer}
          />
        )}

        {result && (
          <div className="flex flex-col items-center w-full animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl text-center">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-white shadow-inner
                ${result.percentage >= 75 ? 'bg-green-500' : result.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                {Math.round(result.percentage)}%
              </div>
              
              <h2 className="text-3xl font-black text-gray-900 mb-2">
                Score: {result.score} / {result.total}
              </h2>
              <p className="text-indigo-600 font-medium italic mb-6">"{result.feedback}"</p>
              
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mb-8 text-left">
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                  Adaptive AI Insight:
                </h4>
                <p className="text-indigo-800 text-sm">
                  Based on your performance, the AI has adapted your future quizzes to 
                  <span className="font-bold uppercase mx-1">{result.nextRecommendedDifficulty}</span> 
                  difficulty to optimize your learning curve.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={startQuiz}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]"
                >
                  Retake ({result.nextRecommendedDifficulty})
                </button>
                <button
                  onClick={reset}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all active:scale-[0.98]"
                >
                  New Topic
                </button>
              </div>
            </div>

            {schedule.length > 0 && <RevisionSchedule schedule={schedule} />}
          </div>
        )}
      </main>

      <footer className="mt-auto py-8 text-gray-400 text-sm font-medium">
        &copy; {new Date().getFullYear()} AceIt AI Prep Agent • Built with Google Gemini
      </footer>
    </div>
  );
};

export default App;
