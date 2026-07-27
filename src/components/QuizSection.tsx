import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { 
  collection, 
  query, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  getDocs,
  where
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Brain, Plus, Loader2, CheckCircle2, Play, Users, ArrowLeft, XCircle } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

interface Quiz {
  id: string;
  title: string;
  topic: string;
  questions: Question[];
  creatorId: string;
  joinCode?: string;
}

interface QuizResponse {
  id: string;
  quizId: string;
  userId: string;
  userEmail: string;
  userName: string;
  score: number;
  total: number;
  createdAt: any;
}

export default function QuizSection({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [user, setUser] = useState(auth.currentUser);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  // View states
  const [viewState, setViewState] = useState<'list' | 'take' | 'responses'>('list');
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState('');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  // Take quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [participantName, setParticipantName] = useState('');
  const [hasStartedQuiz, setHasStartedQuiz] = useState(false);

  // Responses state
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [loadingResponses, setLoadingResponses] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'quizzes'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const qz: Quiz[] = [];
        snapshot.forEach((doc) => {
          qz.push({ id: doc.id, ...doc.data() } as Quiz);
        });
        setQuizzes(qz);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching quizzes:", error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGenerateQuiz = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      });
      if (!res.ok) throw new Error('Failed to generate quiz');
      const questions = await res.json();
      
      const newJoinCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      
      await addDoc(collection(db, 'quizzes'), {
        title: `${topic} Quiz`,
        topic,
        questions,
        creatorId: user.uid,
        joinCode: newJoinCode,
        createdAt: serverTimestamp()
      });
      setTopic('');
    } catch (err) {
      console.error(err);
      alert('Error generating quiz.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleJoinQuiz = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    
    setIsJoining(true);
    try {
      const q = query(collection(db, 'quizzes'), where('joinCode', '==', joinCodeInput.toUpperCase().trim()));
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        alert('Invalid join code');
        return;
      }
      
      const quiz = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Quiz;
      startQuiz(quiz);
      setJoinCodeInput('');
    } catch (err) {
      console.error(err);
      alert('Error joining quiz');
    } finally {
      setIsJoining(false);
    }
  };

  const startQuiz = (quiz: Quiz) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setSelectedQuiz(quiz);
    setViewState('take');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setQuizSubmitted(false);
    setScore(0);
    setHasStartedQuiz(false);
    setParticipantName('');
  };

  const handleOptionSelect = (opt: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: opt }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < (selectedQuiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const submitQuiz = async () => {
    if (!selectedQuiz || !user) return;
    
    let calculatedScore = 0;
    selectedQuiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) calculatedScore++;
    });
    
    setScore(calculatedScore);
    setQuizSubmitted(true);
    
    try {
      await addDoc(collection(db, `quizzes/${selectedQuiz.id}/responses`), {
        quizId: selectedQuiz.id,
        userId: user.uid,
        userEmail: user.email || 'Anonymous',
        userName: participantName.trim() || 'Anonymous',
        score: calculatedScore,
        total: selectedQuiz.questions.length,
        answers: Object.values(answers),
        createdAt: serverTimestamp()
      });
    } catch (err) {
      console.error("Error submitting quiz response", err);
    }
  };

  const viewResponses = async (quiz: Quiz) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setSelectedQuiz(quiz);
    setViewState('responses');
    setLoadingResponses(true);
    
    try {
      const q = query(collection(db, `quizzes/${quiz.id}/responses`));
      const snapshot = await getDocs(q);
      const respList: QuizResponse[] = [];
      snapshot.forEach(doc => {
        respList.push({ id: doc.id, ...doc.data() } as QuizResponse);
      });
      setResponses(respList);
    } catch (err) {
      console.error(err);
      alert('Error fetching responses or unauthorized.');
    } finally {
      setLoadingResponses(false);
    }
  };

  return (
    <section id="quizzes" className="py-24 bg-[#050505] border-t border-base-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center space-x-2 mb-4">
          <Brain className="text-vidyut-blue" size={24} />
          <h2 className="text-vidyut-blue font-semibold uppercase tracking-wider text-sm">Interactive Hub</h2>
        </div>
        <h3 className="text-3xl md:text-5xl font-bold font-display text-white mb-12">AI Generated Quizzes</h3>

        {viewState === 'list' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-base-dark border border-base-border p-6 rounded-sm">
                <h4 className="text-xl font-bold text-white mb-4">Generate New Quiz</h4>
                <p className="text-gray-400 text-sm mb-6">Use AI to instantly generate a quiz on any topic.</p>
                <form onSubmit={handleGenerateQuiz} className="space-y-4 mb-8">
                  <input
                    type="text"
                    value={topic}
                    onChange={e => setTopic(e.target.value)}
                    placeholder="Enter a topic (e.g., Robotics)"
                    required
                    className="w-full p-3 bg-[#0a0a0a] border border-base-border text-white focus:border-vidyut-blue focus:outline-none rounded-sm"
                  />
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full bg-vidyut-blue text-white py-3 font-semibold rounded-sm hover:bg-blue-600 transition-colors flex justify-center items-center space-x-2 disabled:opacity-50"
                  >
                    {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
                    <span>{isGenerating ? 'Generating...' : 'Generate Quiz'}</span>
                  </button>
                </form>

                <h4 className="text-xl font-bold text-white mb-4">Join Quiz</h4>
                <form onSubmit={handleJoinQuiz} className="space-y-4">
                  <input
                    type="text"
                    value={joinCodeInput}
                    onChange={e => setJoinCodeInput(e.target.value)}
                    placeholder="Enter Join Code (e.g., A1B2C3)"
                    required
                    className="w-full p-3 bg-[#0a0a0a] border border-base-border text-white focus:border-vidyut-pink focus:outline-none rounded-sm font-mono uppercase"
                  />
                  <button
                    type="submit"
                    disabled={isJoining}
                    className="w-full bg-vidyut-pink text-white py-3 font-semibold rounded-sm hover:bg-pink-600 transition-colors flex justify-center items-center space-x-2 disabled:opacity-50"
                  >
                    {isJoining ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
                    <span>Join with Code</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {loading ? (
                <div className="flex justify-center py-12"><Loader2 className="animate-spin text-vidyut-blue" size={32} /></div>
              ) : quizzes.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-base-border rounded-sm">
                  <p className="text-gray-400">No quizzes available yet. Generate one!</p>
                </div>
              ) : (
                quizzes.map(quiz => (
                  <motion.div
                    key={quiz.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-base-dark border border-base-border p-6 rounded-sm flex flex-col md:flex-row md:items-center justify-between"
                  >
                    <div className="mb-4 md:mb-0">
                      <h5 className="text-xl font-bold text-white mb-1">{quiz.title}</h5>
                      <div className="flex items-center space-x-4">
                        <p className="text-sm text-gray-400">{quiz.questions.length} Questions</p>
                        {quiz.joinCode && (
                          <span className="px-2 py-1 bg-vidyut-pink/10 border border-vidyut-pink/30 text-vidyut-pink text-xs font-mono rounded-sm">
                            Code: {quiz.joinCode}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      {user?.uid === quiz.creatorId && (
                        <button
                          onClick={() => viewResponses(quiz)}
                          className="px-4 py-2 bg-[#0a0a0a] border border-base-border text-white rounded-sm hover:border-gray-600 transition-colors flex items-center space-x-2 text-sm font-semibold"
                        >
                          <Users size={16} />
                          <span>Responses</span>
                        </button>
                      )}
                      <button
                        onClick={() => startQuiz(quiz)}
                        className="px-4 py-2 bg-white text-black rounded-sm hover:bg-gray-200 transition-colors flex items-center space-x-2 text-sm font-semibold"
                      >
                        <Play size={16} />
                        <span>Take Quiz</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        )}

        {viewState === 'take' && selectedQuiz && (
          <div className="max-w-3xl mx-auto bg-base-dark border border-base-border p-8 rounded-sm">
            <button onClick={() => setViewState('list')} className="text-gray-400 hover:text-white flex items-center space-x-1 mb-6 text-sm">
              <ArrowLeft size={16} /> <span>Back to Quizzes</span>
            </button>
            
            {!quizSubmitted ? (
              !hasStartedQuiz ? (
                <div className="text-center py-8">
                  <h4 className="text-3xl font-bold text-white mb-4">{selectedQuiz.title}</h4>
                  <p className="text-gray-400 mb-8">{selectedQuiz.questions.length} questions • Multiple Choice</p>
                  
                  <div className="max-w-md mx-auto mb-8 text-left">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                    <input
                      type="text"
                      value={participantName}
                      onChange={e => setParticipantName(e.target.value)}
                      placeholder="Enter your name to start"
                      className="w-full p-3 bg-[#0a0a0a] border border-base-border text-white focus:border-vidyut-blue focus:outline-none rounded-sm"
                    />
                  </div>

                  <button
                    onClick={() => setHasStartedQuiz(true)}
                    disabled={!participantName.trim()}
                    className="px-8 py-3 bg-vidyut-blue text-white font-semibold rounded-sm disabled:opacity-50 hover:bg-blue-600 transition-colors"
                  >
                    Start Quiz Now
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}</span>
                    </div>
                    <div className="w-full bg-[#0a0a0a] h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-vidyut-blue h-full transition-all"
                        style={{ width: `${((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-6">
                    {selectedQuiz.questions[currentQuestionIndex].question}
                  </h4>

                  <div className="space-y-3 mb-8">
                    {selectedQuiz.questions[currentQuestionIndex].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleOptionSelect(opt)}
                        className={`w-full text-left p-4 rounded-sm border transition-colors ${
                          answers[currentQuestionIndex] === opt 
                            ? 'border-vidyut-blue bg-vidyut-blue/10 text-white' 
                            : 'border-base-border bg-[#0a0a0a] text-gray-400 hover:border-gray-600 hover:text-gray-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    {currentQuestionIndex < selectedQuiz.questions.length - 1 ? (
                      <button
                        onClick={nextQuestion}
                        disabled={!answers[currentQuestionIndex]}
                        className="px-6 py-3 bg-white text-black font-semibold rounded-sm disabled:opacity-50 hover:bg-gray-200 transition-colors"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button
                        onClick={submitQuiz}
                        disabled={!answers[currentQuestionIndex]}
                        className="px-6 py-3 bg-vidyut-blue text-white font-semibold rounded-sm disabled:opacity-50 hover:bg-blue-600 transition-colors"
                      >
                        Submit Quiz
                      </button>
                    )}
                  </div>
                </div>
              )
            ) : (
              <div className="py-8">
                <div className="text-center mb-8">
                  <CheckCircle2 className="mx-auto text-green-500 mb-4" size={56} />
                  <h4 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h4>
                  <p className="text-xl text-gray-400">
                    You scored <span className="text-vidyut-blue font-bold">{score}</span> out of {selectedQuiz.questions.length}
                  </p>
                </div>

                {/* Answers Review */}
                <div className="space-y-4 mb-8">
                  <h5 className="text-lg font-semibold text-white border-b border-base-border pb-2">Review Your Answers:</h5>
                  {selectedQuiz.questions.map((q, idx) => {
                    const isCorrect = answers[idx] === q.correctAnswer;
                    return (
                      <div key={idx} className="p-4 bg-[#0a0a0a] border border-base-border rounded-sm">
                        <p className="font-semibold text-white mb-2">{idx + 1}. {q.question}</p>
                        <div className="flex items-center space-x-2 text-sm mb-1">
                          {isCorrect ? (
                            <CheckCircle2 size={16} className="text-green-400" />
                          ) : (
                            <XCircle size={16} className="text-red-400" />
                          )}
                          <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                            Your answer: {answers[idx] || 'Not answered'}
                          </span>
                        </div>
                        {!isCorrect && (
                          <p className="text-xs text-gray-400 ml-6">
                            Correct answer: <span className="text-white font-medium">{q.correctAnswer}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="text-center">
                  <button
                    onClick={() => setViewState('list')}
                    className="px-6 py-3 bg-white text-black font-semibold rounded-sm hover:bg-gray-200 transition-colors"
                  >
                    Return to Quizzes
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {viewState === 'responses' && selectedQuiz && (
          <div className="max-w-4xl mx-auto">
            <button onClick={() => setViewState('list')} className="text-gray-400 hover:text-white flex items-center space-x-1 mb-6 text-sm">
              <ArrowLeft size={16} /> <span>Back to Quizzes</span>
            </button>
            
            <div className="bg-base-dark border border-base-border p-8 rounded-sm">
              <h4 className="text-2xl font-bold text-white mb-6">Responses: {selectedQuiz.title}</h4>
              
              {loadingResponses ? (
                <div className="flex justify-center py-12"><Loader2 className="animate-spin text-vidyut-blue" size={32} /></div>
              ) : responses.length === 0 ? (
                <p className="text-gray-400 italic">No responses yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-base-border">
                        <th className="pb-3 text-sm font-semibold text-gray-400">Name</th>
                        <th className="pb-3 text-sm font-semibold text-gray-400">Email</th>
                        <th className="pb-3 text-sm font-semibold text-gray-400">Score</th>
                        <th className="pb-3 text-sm font-semibold text-gray-400">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {responses.map(r => (
                        <tr key={r.id} className="border-b border-base-border/50">
                          <td className="py-4 text-white">{r.userName}</td>
                          <td className="py-4 text-gray-400">{r.userEmail}</td>
                          <td className="py-4 text-white font-semibold text-vidyut-blue">{r.score} / {r.total}</td>
                          <td className="py-4 text-gray-400 text-sm">
                            {r.createdAt?.toDate ? r.createdAt.toDate().toLocaleDateString() : 'Just now'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
