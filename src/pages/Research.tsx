import React, { useEffect, useState } from 'react';
import { Sidebar } from './Admissions';
import { Microscope, FlaskConical, Database, Share2, Award, ArrowRight, Zap, Globe } from 'lucide-react';
import { api } from '../lib/api';

interface ResearchLab {
  id: number;
  name: string;
  description: string;
  level: string;
}

export const Research: React.FC = () => {
  const [activeId, setActiveId] = useState('labs');
  const [labs, setLabs] = useState<ResearchLab[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'labs', label: '重点实验室', icon: <FlaskConical size={18} /> },
    { id: 'projects', label: '科研项目', icon: <Microscope size={18} /> },
    { id: 'achieve', label: '科研成果', icon: <Award size={18} /> },
    { id: 'industry', label: '产学研合作', icon: <Share2 size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.researchLabs();
        if (res.code === 200 && res.data) {
          setLabs(res.data.records || res.data);
        }
      } catch (err) {
        console.error('加载实验室数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 默认数据
  const defaultLabs = [
    { id: 1, name: '自治区大数据处理重点实验室', description: '致力于海量异构数据的高效存储、清洗与挖掘算法研究，为智慧城市建设提供核心技术支撑。', level: '重点实验室' },
    { id: 2, name: '中德智能制造联合研究中心', description: '联合亚琛工业大学，共同研发工业4.0背景下的柔性制造系统与数字孪生技术。', level: '国际合作' },
  ];

  const displayLabs = labs.length > 0 ? labs : defaultLabs;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar title="科学研究" subtitle="Research" items={sidebarItems} activeId={activeId} setActiveId={setActiveId} />
      <div className="flex-1 space-y-16">
        <header className="bg-[#003461] text-white p-12 rounded-2xl relative overflow-hidden academic-shadow">
          <div className="relative z-10 max-w-xl">
            <h1 className="text-5xl font-extrabold font-headline mb-6">探索未知，<br/>定义未来</h1>
            <p className="text-white/70 text-lg mb-8">聚焦国家战略与区域产业升级，在人工智能、半导体材料、网络安全等核心领域持续突破。</p>
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-bold font-headline">12+</div>
                <div className="text-xs uppercase tracking-widest opacity-60">省部级实验室</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-headline">240+</div>
                <div className="text-xs uppercase tracking-widest opacity-60">年度授权专利</div>
              </div>
            </div>
          </div>
          <Zap className="absolute right-[-20px] bottom-[-20px] size-64 text-white/5 rotate-12" />
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {loading ? (
            <div className="col-span-2 text-center py-12">加载中...</div>
          ) : (
            displayLabs.map((lab) => (
              <div key={lab.id} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/20 academic-shadow group hover:border-primary transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary"><Database size={24} /></div>
                  <span className="text-xs font-bold text-secondary">{lab.level}</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-4 font-headline">{lab.name}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{lab.description}</p>
                <button className="text-primary font-bold text-sm flex items-center gap-1">了解实验室详情 <ArrowRight size={16} /></button>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
};
