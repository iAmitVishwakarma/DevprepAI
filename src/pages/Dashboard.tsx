import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Flame, CheckCircle2, TrendingUp, Calendar, Trophy, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { CURRICULUM } from '../constants/curriculum';

const StatCard = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4"
  >
    <div className={cn("p-3 rounded-2xl", color)}>
      <Icon size={24} className="text-white" />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const [streak, setStreak] = useState(5);
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  const totalTopics = CURRICULUM.reduce((acc, level) => acc + level.topics.length, 0);
  const overallProgress = Math.round((completedTopics.length / totalTopics) * 100);

  // Find current level (first level not 100% complete)
  const currentLevel = CURRICULUM.find(level => {
    const levelTopicIds = level.topics.map(t => t.id);
    const completedInLevel = levelTopicIds.filter(id => completedTopics.includes(id)).length;
    return completedInLevel < levelTopicIds.length;
  }) || CURRICULUM[0];

  const tasks = currentLevel?.topics?.slice(0, 4).map(topic => ({
    id: topic.id,
    title: topic.name,
    topic: currentLevel.category,
    completed: completedTopics.includes(topic.id)
  })) || [];

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Welcome back! 👋</h2>
          <p className="text-slate-500">You are currently at <span className="text-indigo-600 font-bold">Level {currentLevel.id}</span></p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
          <Trophy size={20} className="text-amber-500" />
          <span className="font-bold text-slate-700">{overallProgress}% Roadmap Done</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={Flame} 
          label="Current Streak" 
          value={`${streak} Days`} 
          color="bg-orange-500" 
        />
        <StatCard 
          icon={CheckCircle2} 
          label="Topics Mastered" 
          value={completedTopics.length} 
          color="bg-emerald-500" 
        />
        <StatCard 
          icon={TrendingUp} 
          label="Overall Progress" 
          value={`${overallProgress}%`} 
          color="bg-indigo-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Tasks */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Calendar size={20} className="text-indigo-600" />
              Level {currentLevel.id} Tasks
            </h3>
            <Link to="/learn" className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {tasks.map((task) => (
              <div 
                key={task.id}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                  task.completed ? "bg-slate-50 border-slate-100 opacity-60" : "bg-white border-slate-100 hover:border-indigo-200"
                )}
              >
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                  task.completed ? "bg-indigo-600 border-indigo-600" : "border-slate-300"
                )}>
                  {task.completed && <CheckCircle2 size={14} className="text-white" />}
                </div>
                <div className="flex-1">
                  <p className={cn("font-medium", task.completed && "line-through")}>{task.title}</p>
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">{task.topic}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Roadmap Snapshot */}
        <section className="space-y-6">
          <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Continue Roadmap</h3>
              <p className="text-indigo-100 mb-6 text-sm">Next: {currentLevel.title}</p>
              <div className="w-full bg-indigo-500/50 h-2 rounded-full mb-6 overflow-hidden">
                <div className="bg-white h-full transition-all duration-1000" style={{ width: `${overallProgress}%` }} />
              </div>
              <Link 
                to="/learn" 
                className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
              >
                Go to Level {currentLevel.id}
              </Link>
            </div>
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-50" />
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-4">English Practice</h3>
            <p className="text-slate-500 text-sm mb-6">Improve your communication skills for the next interview.</p>
            <Link 
              to="/practice" 
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl border-2 border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-50 transition-all"
            >
              Practice Now
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
