import React, { useEffect, useState } from 'react';
import { Sidebar } from './Admissions';
import { School, Award, BookOpen, Trophy, ShieldCheck, ArrowRight, MemoryStick, Rocket, Check } from 'lucide-react';
import { api } from '../lib/api';

interface TrainingProgram {
  id: number;
  name: string;
  description: string;
  level: string;
}

export const Talent: React.FC = () => {
  const [activeId, setActiveId] = useState('undergrad');
  const [programs, setPrograms] = useState<TrainingProgram[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'undergrad', label: '本科生教育', icon: <School size={18} /> },
    { id: 'grad', label: '研究生培养', icon: <Award size={18} /> },
    { id: 'courses', label: '课程建设', icon: <BookOpen size={18} /> },
    { id: 'achieve', label: '学生成就', icon: <Trophy size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.trainingPrograms();
        if (res.code === 200 && res.data) {
          setPrograms(res.data.records || res.data);
        }
      } catch (err) {
        console.error('加载培养方案失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 默认数据
  const defaultPrograms = [
    { id: 1, name: '网络空间安全工程', description: '聚焦工业互联网安全、密码学及大数据安全。', level: '本科' },
    { id: 2, name: '人工智能卓越班', description: '与国内顶尖科技巨头联合办学，采用双导师制。', level: '本科' },
  ];

  const displayPrograms = programs.length > 0 ? programs : defaultPrograms;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar title="人才培养" subtitle="Talent" items={sidebarItems} activeId={activeId} setActiveId={setActiveId} />
      <div className="flex-1 space-y-12">
        <div className="relative rounded-xl overflow-hidden academic-shadow min-h-[250px]">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH1U163hw_IwPzQaiGlH9FCVgu0zOLdMBKeA&s" 
            alt="人才培养" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 p-12 text-white">
            <h1 className="text-4xl font-bold font-headline mb-4">智汇电子，育领航人才</h1>
            <p className="opacity-80">构建跨学科、研究型、国际化的卓越工程师培养体系。</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            <div className="col-span-2 text-center py-12">加载中...</div>
          ) : (
            displayPrograms.map((program) => (
              <div key={program.id} className="bg-white p-8 rounded-xl academic-shadow">
                <h3 className="text-xl font-bold mb-4">{program.name}</h3>
                <p className="text-sm text-on-surface-variant">{program.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
