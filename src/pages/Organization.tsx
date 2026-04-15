import React, { useEffect, useState } from 'react';
import { Sidebar } from './Admissions';
import { Building2, Users, BookOpen, Briefcase, GraduationCap, Home, UserCheck, BookMarked, Wallet } from 'lucide-react';
import { api } from '../lib/api';

interface Department {
  id: number;
  name: string;
  description: string;
  typeCode: string;
}

export const Organization: React.FC = () => {
  const [activeId, setActiveId] = useState('admin');
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'teaching', label: '教学单位', icon: <GraduationCap size={18} /> },
    { id: 'admin', label: '党政机构', icon: <Briefcase size={18} /> },
    { id: 'direct', label: '直属单位', icon: <Building2 size={18} /> },
    { id: 'support', label: '教辅机构', icon: <BookOpen size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.departments(activeId);
        if (res.code === 200 && res.data) {
          setDepartments(res.data.records || res.data);
        }
      } catch (err) {
        console.error('加载部门数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [activeId]);

  // 默认数据
  const defaultDepartments = [
    { id: 1, name: '党政办公室', description: '负责学院党委、行政日常工作，统筹协调各部门工作。', typeCode: 'admin' },
    { id: 2, name: '组织人事处', description: '负责基层党组织建设、干部管理、教职工队伍建设等工作。', typeCode: 'admin' },
    { id: 3, name: '教务处', description: '负责全校本专科教学运行管理、专业建设、课程建设与教学质量监控。', typeCode: 'admin' },
    { id: 4, name: '财务处', description: '负责学校各项经费的预决算管理、会计核算、财务监督及资金筹措等工作。', typeCode: 'admin' },
  ];

  const displayDepartments = departments.length > 0 ? departments : defaultDepartments;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar 
        title="组织机构" 
        subtitle="Directory" 
        items={sidebarItems} 
        activeId={activeId} 
        setActiveId={setActiveId} 
      />
      
      <main className="flex-1 flex flex-col gap-10">
        <header className="flex flex-col gap-4 border-b border-outline-variant/20 pb-8">
          <h2 className="text-on-surface font-headline text-[2.5rem] tracking-tight font-bold leading-tight">党政机构</h2>
          <p className="text-on-surface-variant font-body text-base max-w-2xl leading-relaxed">
            党政机构负责学院日常运营管理、战略规划制定以及整体治理工作，确保学院发展与教育使命保持高度一致。
          </p>
        </header>

        <div className="flex flex-col gap-4">
          {loading ? (
            <div className="text-center py-12">加载中...</div>
          ) : (
            displayDepartments.map((dept) => (
              <article key={dept.id} className="bg-surface-container-lowest rounded-xl p-6 flex items-center justify-between border border-outline-variant/15 hover:-translate-y-[2px] hover:shadow-lg transition-all duration-300 group academic-shadow">
                <div className="flex items-center gap-6">
                  <div className="bg-surface-container-low text-primary flex items-center justify-center rounded-lg shrink-0 size-14 group-hover:bg-primary/10 transition-colors">
                    <Building2 size={28} />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="text-on-surface font-headline text-lg font-bold leading-tight">{dept.name}</h3>
                    <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-lg line-clamp-2">
                      {dept.description}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 pl-6">
                  <button className="bg-transparent border border-outline-variant/30 text-on-surface hover:bg-surface-container-low px-5 py-2.5 rounded-lg font-medium transition-all group-hover:border-primary/50 group-hover:text-primary">
                    查看详情
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
};
