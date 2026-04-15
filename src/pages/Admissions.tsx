import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { LayoutGrid, Building2, GraduationCap, Microscope, Briefcase, Globe, HelpCircle, Phone, ArrowRight, ExternalLink, CheckCircle2, MapPin, Calendar, FileText } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { api } from '../lib/api';

interface JobFair {
  id: number;
  title: string;
  type: string;
  location: string;
  startTime: string;
}

interface SidebarProps {
  title: string;
  subtitle: string;
  items: { id: string; label: string; icon: React.ReactNode }[];
  activeId: string;
  setActiveId: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ title, subtitle, items, activeId, setActiveId }) => {
  return (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="bg-surface-container-low dark:bg-slate-950 flex flex-col py-8 sticky top-24 rounded-xl academic-shadow">
        <div className="px-6 mb-8">
          <h2 className="font-headline font-bold text-xl text-[#003461] dark:text-blue-400">{title}</h2>
          <p className="text-xs text-on-surface-variant tracking-wider uppercase mt-1">{subtitle}</p>
        </div>
        <nav className="space-y-1 px-4">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 transition-all rounded-lg text-left",
                activeId === item.id
                  ? "bg-white dark:bg-slate-900 text-[#B52426] font-bold academic-shadow"
                  : "text-[#424750] dark:text-slate-400 hover:translate-x-1 hover:text-[#003461]"
              )}
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        {title === '招生就业' && (
          <div className="mt-12 mx-4 p-6 bg-white rounded-xl academic-shadow">
            <h4 className="text-primary font-bold text-sm mb-2">招生咨询热线</h4>
            <p className="text-2xl font-headline font-extrabold text-primary mb-1">400-123-4567</p>
            <p className="text-xs text-on-surface-variant">周一至周五 08:30 - 17:30</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export const Admissions: React.FC = () => {
  const [activeId, setActiveId] = useState('guide');
  const [jobFairs, setJobFairs] = useState<JobFair[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'guide', label: '招生简章', icon: <FileText size={18} /> },
    { id: 'policy', label: '录取政策', icon: <CheckCircle2 size={18} /> },
    { id: 'qa', label: '在线问答', icon: <HelpCircle size={18} /> },
    { id: 'career', label: '就业指导', icon: <Briefcase size={18} /> },
    { id: 'events', label: '招聘会信息', icon: <Calendar size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.jobFairs(1, 3);
        if (res.code === 200 && res.data?.records) {
          setJobFairs(res.data.records);
        }
      } catch (err) {
        console.error('加载招聘会数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 默认招聘会数据
  const defaultJobFairs: JobFair[] = [
    { id: 1, title: '2024年秋季电子信息类人才大中型双选会', type: '双选会', location: '校本部体育馆', startTime: '2024-10-24' },
  ];

  const displayJobFairs = jobFairs.length > 0 ? jobFairs : defaultJobFairs;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar 
        title="招生就业" 
        subtitle="Admissions & Career" 
        items={sidebarItems} 
        activeId={activeId} 
        setActiveId={setActiveId} 
      />
      
      <div className="flex-1 space-y-16">
        {/* Hero Banner */}
        <header className="relative overflow-hidden rounded-2xl bg-primary-container min-h-[400px] flex items-center p-12 academic-shadow">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHz4amtjwgDczMDuow5ZhyJtQ4lXuciNPnmuS71Az53Y2xMtx2vpr9N_Fl9ZsrQDN0HAZvluzfzyjGcs3nuReYhFIM6MDuugwESIYNolMmvPe2j8PfEpDnkL2N0NqPDzevPbNEiZ44LZU7vgc046B3LV9sKdhgVv_-l6lQOnb-D40bU0_zaOVnCZuMe_54fG1RscUiuGb7H0rRVizd8zRGllupUYBDfNo2-X7gWTU26hQW4tXDRKaSPvzzIuz2tRJpqxhStyIjkzms" 
            alt="Hero" 
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
          <div className="relative z-10 max-w-2xl text-white">
            <span className="inline-block px-3 py-1 bg-secondary text-white text-xs font-bold rounded-sm mb-4 tracking-widest uppercase">Admissions & Career</span>
            <h1 className="font-headline text-5xl font-extrabold leading-tight mb-6 tracking-tight">筑梦电讯，<br/>开启信息时代新征程</h1>
            <p className="text-surface-container-highest text-lg mb-8 leading-relaxed">内蒙古电子信息大学致力于培养具有国际视野和创新精神的信息技术人才。在这里，发现你的潜能，连接无限可能。</p>
            <div className="flex gap-4">
              <button className="bg-secondary text-white px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform flex items-center gap-2">
                立即报考 Apply Now <ArrowRight size={18} />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-colors">
                就业门户 Student Portal
              </button>
            </div>
          </div>
        </header>

        {/* Undergraduate Admissions */}
        <section>
          <div className="flex items-end justify-between mb-8 border-l-4 border-secondary pl-6">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface">本科生招生</h2>
              <p className="text-on-surface-variant mt-1">Discover your potential and join our academic community.</p>
            </div>
            <a className="text-primary font-bold text-sm flex items-center gap-1 hover:underline" href="#">查看全部政策 <ExternalLink size={14} /></a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative group overflow-hidden rounded-xl bg-white academic-shadow transition-all hover:-translate-y-1">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJr_B1GusKEdW5TYbQH3q-K-exKNAIOpc8LrtLfESGTYnW06SCr4QiVUi5PrjJTaXx_BG94TLRyM22Sn1VHd_yg88sbdZYvEibCILyH9TCc0lg576f2w3vvh5lJMVyWN-IuMznetN5xsSK2PRpq9KVgiuCwtO7-cwUfxiF5Ww8u-c_8xY-aPlXu0D_6XSYiXapKH2N9rR8p50GAxo-CZ5As32VQQapyPcNzBafNhyQzKEyUO7ud2hYjO8opBZ0g71lhxIn58Z0DuwC" 
                  alt="Brochure" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-2 block">2024 Enrollment</span>
                <h3 className="font-headline text-2xl font-bold mb-4">2024年本科生招生简章发布</h3>
                <p className="text-on-surface-variant leading-relaxed mb-6">详细解读各专业录取分数线、招生名额分配以及特色专业优势，为您的报考提供全方位指引。</p>
                <button className="border-b-2 border-primary text-primary font-bold py-1 hover:text-secondary hover:border-secondary transition-colors">点击下载 PDF (12.4MB)</button>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group academic-shadow">
                <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <LayoutGrid size={20} />
                </div>
                <h4 className="font-bold text-lg mb-2">历年分数线查询</h4>
                <p className="text-sm text-on-surface-variant">覆盖全国31个省市自治区，近五年录取详情一键查询。</p>
              </div>
              <div className="p-6 bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group academic-shadow">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <Globe size={20} />
                </div>
                <h4 className="font-bold text-lg mb-2">院长宣讲直播间</h4>
                <p className="text-sm text-on-surface-variant">各二级学院院长亲临直播，在线深度解析学科发展与前景。</p>
              </div>
            </div>
          </div>
        </section>

        {/* Employment Services */}
        <section className="bg-surface-container-lowest rounded-2xl p-10 academic-shadow">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">毕业生就业服务</h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">我们为每位学子提供全周期的职业生涯规划支持。从入校时的职业测评到毕业时的名企推荐，助力学子精准就业。</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <CheckCircle2 className="text-secondary" size={18} /> 2023届毕业生初次就业率 96.5%
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <CheckCircle2 className="text-secondary" size={18} /> 世界500强企业签约占比 32%
                </div>
              </div>
              <button className="mt-10 w-full py-4 bg-primary text-white rounded-lg font-bold hover:shadow-lg hover:shadow-primary/20 transition-all">进入就业信息网</button>
            </div>
            <div className="md:w-2/3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {loading ? (
                  <div className="col-span-2 text-center py-12">加载中...</div>
                ) : (
                  displayJobFairs.map((fair) => (
                    <div key={fair.id} className="bg-surface p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group academic-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-xs bg-surface-container-high px-2 py-1 rounded text-primary font-bold">{fair.type}</div>
                        <span className="text-xs text-secondary font-bold">{fair.startTime?.split('T')[0]?.split('-')[1]}月{fair.startTime?.split('T')[0]?.split('-')[2]}日</span>
                      </div>
                      <h4 className="font-bold text-on-surface mb-2 group-hover:text-primary">{fair.title}</h4>
                      <p className="text-xs text-on-surface-variant mb-4 flex items-center gap-1">
                        <MapPin size={12} /> {fair.location}
                      </p>
                      <div className="flex -space-x-2">
                        {['H', 'T', '+'].map((c, i) => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">{c}</div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
                <div className="bg-surface p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all academic-shadow">
                  <Microscope className="text-primary mb-4" size={32} />
                  <h4 className="font-bold text-on-surface mb-2">职业生涯咨询预约</h4>
                  <p className="text-sm text-on-surface-variant mb-4">一对一导师辅导，涵盖简历诊断、面试技巧及职业规划。</p>
                  <a className="text-primary font-bold text-sm flex items-center gap-1" href="#">立即预约 <Calendar size={14} /></a>
                </div>
                <div className="bg-primary-container p-6 rounded-xl text-white col-span-1 sm:col-span-2 flex items-center justify-between academic-shadow">
                  <div>
                    <h4 className="font-bold text-lg mb-1">毕业生去向白皮书</h4>
                    <p className="text-white/70 text-sm">深度分析近三年校友行业分布与薪酬情况</p>
                  </div>
                  <button className="bg-white text-primary px-6 py-2 rounded-lg font-bold text-sm">阅读报告</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
