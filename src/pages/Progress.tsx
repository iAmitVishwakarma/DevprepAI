import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, CheckCircle2, Clock, Calendar, BarChart3, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CURRICULUM } from '../constants/curriculum';
import { cn } from '../lib/utils';

export default function Progress() {
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const { data, error } = await supabase
        .from('progress')
        .select('topic_id, date')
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

  const getLevelStats = (level: any) => {
    const levelTopicIds = level?.topics?.map((t: any) => t.id) || [];
    const completed = levelTopicIds.filter((id: string) => completedTopics.includes(id)).length;
    return {
      completed,
      total: levelTopicIds.length,
      percentage: Math.round((completed / levelTopicIds.length) * 100) || 0
    };
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Your Progress</h2>
        <p className="text-slate-500">Track your journey to becoming a Full Stack Engineer.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
            <BarChart3 className="text-indigo-600" size={24} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Overall Completion</p>
          <p className="text-2xl font-bold text-slate-900">{overallProgress}%</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
            <CheckCircle2 className="text-emerald-600" size={24} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Topics Mastered</p>
          <p className="text-2xl font-bold text-slate-900">{completedTopics.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-4">
            <Clock className="text-orange-600" size={24} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Days Active</p>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100">
          <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-4">
            <Trophy className="text-amber-600" size={24} />
          </div>
          <p className="text-slate-500 text-sm font-medium">Levels Cleared</p>
          <p className="text-2xl font-bold text-slate-900">
            {CURRICULUM.filter(l => getLevelStats(l).percentage === 100).length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold">Level Breakdown</h3>
          <span className="text-sm font-medium text-slate-500">{completedTopics.length} / {totalTopics} Topics</span>
        </div>
        <div className="divide-y divide-slate-50">
          {CURRICULUM.map((level) => {
            const stats = getLevelStats(level);
            return (
              <div key={level.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-bold",
                    stats.percentage === 100 ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
                  )}>
                    {level.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{level.title}</h4>
                    <p className="text-xs text-slate-500">{level.category}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="hidden md:block w-48">
                    <div className="flex items-center justify-between text-[10px] font-bold mb-1">
                      <span className="text-slate-400 uppercase">Progress</span>
                      <span className="text-indigo-600">{stats.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full" style={{ width: `${stats.percentage}%` }} />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{stats.completed} / {stats.total}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Topics</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
