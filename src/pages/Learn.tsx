import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  CheckCircle2, 
  Lock, 
  Play, 
  Trophy, 
  BookOpen, 
  HelpCircle, 
  Loader2, 
  X,
  Check,
  ArrowLeft
} from 'lucide-react';
import { CURRICULUM, Level, Topic } from '../constants/curriculum';
import { generateLearningContent, generateQuiz } from '../lib/gemini';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

export default function Learn() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [loadingTopicId, setLoadingTopicId] = useState<string | null>(null);
  const [topicContents, setTopicContents] = useState<Record<string, any>>({});
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<any>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const { data, error } = await supabase
        .from('progress')
        .select('topic_id')
        .eq('completed', true);
      
      if (error) throw error;
      setCompletedTopics(data?.map(p => p.topic_id) || []);
    } catch (err) {
      console.error("Error fetching progress:", err);
    }
  };

  const toggleTopicCompletion = async (topicId: string) => {
    const isCompleted = completedTopics.includes(topicId);
    try {
      if (isCompleted) {
        await supabase.from('progress').delete().eq('topic_id', topicId);
        setCompletedTopics(prev => prev.filter(id => id !== topicId));
      } else {
        await supabase.from('progress').insert({
          topic_id: topicId,
          completed: true,
          date: new Date().toISOString()
        });
        setCompletedTopics(prev => [...prev, topicId]);
      }
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  };

  const handleTopicClick = async (topic: Topic) => {
    if (expandedTopicId === topic.id) {
      setExpandedTopicId(null);
      return;
    }

    setExpandedTopicId(topic.id);
    
    // If we already have content, don't fetch again
    if (topicContents[topic.id]) return;

    setLoadingTopicId(topic.id);
    setError(null);
    
    try {
      // 1. Check Database first
      const { data: dbData, error: dbError } = await supabase
        .from('topic_content')
        .select('content')
        .eq('topic_id', topic.id)
        .maybeSingle();

      if (dbData?.content) {
        setTopicContents(prev => ({ ...prev, [topic.id]: dbData.content }));
        setLoadingTopicId(null);
        return;
      }

      // 2. Generate with AI if not in DB
      const aiData = await generateLearningContent(topic.name);
      
      // 3. Save to Database
      await supabase.from('topic_content').upsert({
        topic_id: topic.id,
        content: aiData
      });

      setTopicContents(prev => ({ ...prev, [topic.id]: aiData }));
    } catch (err: any) {
      console.error("Error fetching topic content:", err);
      setError(err.message);
    } finally {
      setLoadingTopicId(null);
    }
  };

  const handleStartQuiz = async () => {
    if (!selectedLevel) return;
    setLoading(true);
    setError(null);
    setQuizMode(true);
    setQuizSubmitted(false);
    setQuizAnswers([]);
    try {
      const data = await generateQuiz(selectedLevel.title, selectedLevel.topics.map(t => t.name));
      setQuiz(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getLevelProgress = (level: Level) => {
    const levelTopicIds = level.topics.map(t => t.id);
    const completedInLevel = levelTopicIds.filter(id => completedTopics.includes(id)).length;
    return (completedInLevel / levelTopicIds.length) * 100;
  };

  if (selectedLevel) {
    return (
      <div className="space-y-8">
        <button 
          onClick={() => {
            setSelectedLevel(null);
            setExpandedTopicId(null);
            setQuizMode(false);
          }}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Roadmap
        </button>

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-wider text-xs">Level {selectedLevel.id} • {selectedLevel.category}</span>
            <h2 className="text-3xl font-bold text-slate-900">{selectedLevel.title}</h2>
          </div>
          <button 
            onClick={handleStartQuiz}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            <Trophy size={20} />
            Take Level Quiz
          </button>
        </header>

        <div className="space-y-6">
          {/* Topics List - Now Full Width with Inline Expansion */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <BookOpen size={20} className="text-indigo-600" />
              Topics
            </h3>
            
            <AnimatePresence mode="wait">
              {quizMode ? (
                <motion.div 
                  key="quiz"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white p-8 rounded-3xl border border-slate-100 space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">Level Quiz</h3>
                    <button onClick={() => setQuizMode(false)} className="text-slate-400 hover:text-slate-600">
                      <X size={24} />
                    </button>
                  </div>

                  {quiz?.questions?.map((q: any, i: number) => (
                    <div key={i} className="space-y-4">
                      <p className="font-bold text-lg text-slate-800">{i + 1}. {q.question}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options?.map((option: string, optIdx: number) => (
                          <button
                            key={optIdx}
                            disabled={quizSubmitted}
                            onClick={() => {
                              const newAnswers = [...quizAnswers];
                              newAnswers[i] = optIdx;
                              setQuizAnswers(newAnswers);
                            }}
                            className={cn(
                              "p-4 rounded-xl border text-left transition-all font-medium text-sm",
                              quizAnswers[i] === optIdx 
                                ? "bg-indigo-600 border-indigo-600 text-white" 
                                : "bg-white border-slate-100 hover:border-indigo-200",
                              quizSubmitted && optIdx === q.correctAnswer && "bg-emerald-500 border-emerald-500 text-white",
                              quizSubmitted && quizAnswers[i] === optIdx && optIdx !== q.correctAnswer && "bg-red-500 border-red-500 text-white"
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      {quizSubmitted && (
                        <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl italic">
                          <span className="font-bold text-slate-700">Explanation:</span> {q.explanation}
                        </p>
                      )}
                    </div>
                  ))}

                  {!quizSubmitted ? (
                    <button 
                      onClick={() => setQuizSubmitted(true)}
                      disabled={quizAnswers.length < (quiz?.questions.length || 0)}
                      className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all"
                    >
                      Submit Quiz
                    </button>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="p-6 bg-indigo-50 rounded-3xl">
                        <p className="text-indigo-900 font-bold text-xl">
                          Score: {quizAnswers.filter((ans, i) => ans === quiz.questions[i].correctAnswer).length} / {quiz.questions.length}
                        </p>
                      </div>
                      <button 
                        onClick={() => setQuizMode(false)}
                        className="text-indigo-600 font-bold hover:underline"
                      >
                        Back to Lessons
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {selectedLevel.topics.map((topic) => (
                    <div key={topic.id} className="space-y-2">
                      <button
                        onClick={() => handleTopicClick(topic)}
                        className={cn(
                          "w-full flex items-center justify-between p-5 rounded-2xl border transition-all text-left",
                          expandedTopicId === topic.id 
                            ? "bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200 shadow-lg shadow-indigo-100/50" 
                            : "bg-white border-slate-100 hover:border-indigo-100"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <div 
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTopicCompletion(topic.id);
                            }}
                            className={cn(
                              "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors",
                              completedTopics.includes(topic.id) 
                                ? "bg-emerald-500 border-emerald-500" 
                                : "border-slate-200 hover:border-indigo-400"
                            )}
                          >
                            {completedTopics.includes(topic.id) && <Check size={16} className="text-white" />}
                          </div>
                          <span className={cn(
                            "font-bold text-base", 
                            completedTopics.includes(topic.id) ? "text-slate-400" : "text-slate-800"
                          )}>
                            {topic.name}
                          </span>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedTopicId === topic.id ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight size={20} className="text-slate-400" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {expandedTopicId === topic.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-inner space-y-6 mb-4">
                              {loadingTopicId === topic.id ? (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                  <Loader2 className="animate-spin text-indigo-600" size={32} />
                                  <p className="text-slate-500 font-medium animate-pulse">AI is generating your lesson...</p>
                                </div>
                              ) : topicContents[topic.id] ? (
                                <div className="space-y-8">
                                  <section>
                                    <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                      <BookOpen size={18} />
                                      Notes
                                    </h4>
                                    <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-headings:text-slate-900 prose-strong:text-indigo-600">
                                      <ReactMarkdown>{topicContents[topic.id].notes}</ReactMarkdown>
                                    </div>
                                  </section>

                                  <section className="pt-6 border-t border-slate-50">
                                    <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                                      <HelpCircle size={18} />
                                      Interview Q&A
                                    </h4>
                                    <div className="space-y-6">
                                      {topicContents[topic.id]?.interviewQuestions?.map((q: any, i: number) => (
                                        <div key={i} className="bg-slate-50 p-5 rounded-2xl space-y-2 border border-slate-100">
                                          <p className="font-bold text-slate-900">Q: {q.question}</p>
                                          <p className="text-slate-600 leading-relaxed">{q.answer}</p>
                                        </div>
                                      ))}
                                    </div>
                                  </section>
                                </div>
                              ) : error ? (
                                <div className="p-6 bg-red-50 text-red-600 rounded-2xl flex items-center gap-3">
                                  <X size={20} />
                                  <p className="font-medium">{error}</p>
                                </div>
                              ) : null}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Learning Roadmap</h2>
        <p className="text-slate-500">30 Levels to master Full Stack Engineering. One day at a time.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CURRICULUM.map((level) => {
          const progress = getLevelProgress(level);
          const isLocked = level.id > 0 && getLevelProgress(CURRICULUM[level.id - 1]) < 50;

          return (
            <motion.div
              key={level.id}
              whileHover={!isLocked ? { y: -5 } : {}}
              onClick={() => !isLocked && setSelectedLevel(level)}
              className={cn(
                "p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden group",
                isLocked 
                  ? "bg-slate-50 border-slate-100 grayscale opacity-60 cursor-not-allowed" 
                  : "bg-white border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Level {level.id}</span>
                {isLocked ? <Lock size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />}
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-2">{level.title}</h3>
              <p className="text-xs text-slate-400 font-medium mb-6">{level.category}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500">Progress</span>
                  <span className="text-indigo-600">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="bg-indigo-600 h-full"
                  />
                </div>
              </div>

              {progress === 100 && (
                <div className="absolute -right-2 -bottom-2 opacity-10">
                  <Trophy size={80} className="text-indigo-600" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
