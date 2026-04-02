import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, User, Briefcase, Loader2, ChevronRight, CheckCircle2, X } from 'lucide-react';
import { generateEnglishPractice, generateProjectExplanation } from '../lib/gemini';
import { supabase } from '../lib/supabase';
import { cn } from '../lib/utils';

export default function Practice() {
  const [activeTab, setActiveTab] = useState<'english' | 'project' | 'mock'>('english');
  const [loading, setLoading] = useState(false);
  const [englishData, setEnglishData] = useState<any>(null);
  const [projectName, setProjectName] = useState('');
  const [projectData, setProjectData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === 'english') {
      fetchCachedEnglish();
    }
  }, [activeTab]);

  const fetchCachedEnglish = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('practice_content')
        .select('content')
        .eq('type', 'english')
        .eq('key', today)
        .maybeSingle();
      
      if (data?.content) {
        setEnglishData(data.content);
      }
    } catch (err) {
      console.error("Error fetching cached English practice:", err);
    }
  };

  const handleGenerateEnglish = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateEnglishPractice();
      const today = new Date().toISOString().split('T')[0];
      
      // Save to cache
      await supabase.from('practice_content').upsert({
        type: 'english',
        key: today,
        content: data
      });

      setEnglishData(data);
    } catch (err: any) {
      setError(err.message || "Failed to generate English practice.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateProject = async () => {
    if (!projectName) return;
    setLoading(true);
    setError(null);
    try {
      // Check cache first
      const { data: cached, error: cacheError } = await supabase
        .from('practice_content')
        .select('content')
        .eq('type', 'project')
        .eq('key', projectName.toLowerCase().trim())
        .maybeSingle();

      if (cached?.content) {
        setProjectData(cached.content);
        setLoading(false);
        return;
      }

      const data = await generateProjectExplanation(projectName);
      
      // Save to cache
      await supabase.from('practice_content').upsert({
        type: 'project',
        key: projectName.toLowerCase().trim(),
        content: data
      });

      setProjectData(data);
    } catch (err: any) {
      setError(err.message || "Failed to generate project explanation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Practice Zone</h2>
        <p className="text-slate-500">Sharpen your communication and interview skills.</p>
      </header>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-200 rounded-2xl w-fit">
        {[
          { id: 'english', label: 'English Practice', icon: MessageSquare },
          { id: 'project', label: 'Project Trainer', icon: Briefcase },
          { id: 'mock', label: 'Mock Interview', icon: User },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all",
              activeTab === tab.id 
                ? "bg-white text-indigo-600 shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 bg-red-50 border border-red-100 p-6 rounded-3xl text-red-600 flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
            <X size={20} />
          </div>
          <div>
            <p className="font-bold">Practice Session Error</p>
            <p className="text-sm opacity-80">{error}</p>
          </div>
        </motion.div>
      )}

      <div className="mt-8">
        {activeTab === 'english' && (
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold">Daily English</h3>
                  <p className="text-slate-500 text-sm">Practice these sentences aloud to improve fluency.</p>
                </div>
                <button 
                  onClick={handleGenerateEnglish}
                  disabled={loading}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : 'Generate New'}
                </button>
              </div>

              {englishData ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Speaking Sentences</h4>
                    {englishData?.speakingSentences?.map((s: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl">
                        <span className="text-indigo-600 font-bold">{i + 1}.</span>
                        <p className="text-slate-700 font-medium">{s}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">HR Answer Sample</h4>
                    <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                      <p className="font-bold text-indigo-900 mb-2">Q: {englishData.hrAnswer.question}</p>
                      <p className="text-indigo-800 leading-relaxed italic">"{englishData.hrAnswer.answer}"</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                  <p className="text-slate-400">Click generate to start your daily practice.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'project' && (
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-2">Project Explanation Trainer</h3>
              <p className="text-slate-500 text-sm mb-8">Learn how to explain your projects professionally.</p>
              
              <div className="flex gap-4 mb-8">
                <input 
                  type="text" 
                  placeholder="Enter project name (e.g. E-commerce App)"
                  className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
                <button 
                  onClick={handleGenerateProject}
                  disabled={loading || !projectName}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Train Me'}
                </button>
              </div>

              {projectData && (
                <div className="space-y-6">
                  {[
                    { label: 'Problem', value: projectData.problem, color: 'bg-red-50 text-red-700' },
                    { label: 'Solution', value: projectData.solution, color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Tech Stack', value: projectData.tech, color: 'bg-indigo-50 text-indigo-700' },
                    { label: 'Challenges', value: projectData.challenge, color: 'bg-amber-50 text-amber-700' },
                    { label: 'Result', value: projectData.result, color: 'bg-blue-50 text-blue-700' },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col md:flex-row gap-4 md:gap-8">
                      <div className={cn("w-full md:w-32 px-4 py-2 rounded-xl font-bold text-sm h-fit text-center", item.color)}>
                        {item.label}
                      </div>
                      <p className="flex-1 text-slate-600 leading-relaxed">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'mock' && (
          <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={40} className="text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Mock Interview Mode</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-8">
              AI will act as an interviewer and ask you questions one by one. You'll provide answers and get feedback.
            </p>
            <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Start Mock Interview
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
