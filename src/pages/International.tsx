import React, { useEffect, useState } from 'react';
import { Sidebar } from './Admissions';
import { Globe, Plane, Users, BookOpen, MapPin, ArrowRight, ExternalLink, Languages } from 'lucide-react';
import { api } from '../lib/api';

interface PartnerUniversity {
  id: number;
  name: string;
  englishName: string;
  country: string;
  logo?: string;
}

interface ExchangeProgram {
  id: number;
  name: string;
  type: string;
  description: string;
}

export const International: React.FC = () => {
  const [activeId, setActiveId] = useState('exchange');
  const [partners, setPartners] = useState<PartnerUniversity[]>([]);
  const [programs, setPrograms] = useState<ExchangeProgram[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'exchange', label: '交换生项目', icon: <Plane size={18} /> },
    { id: 'partners', label: '全球合作伙伴', icon: <Globe size={18} /> },
    { id: 'study-abroad', label: '海外访学', icon: <BookOpen size={18} /> },
    { id: 'intl-students', label: '留学生教育', icon: <Users size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [partnersRes, programsRes] = await Promise.all([
          api.partnerUniversities(),
          api.exchangePrograms(),
        ]);
        if (partnersRes.code === 200 && partnersRes.data) {
          setPartners(partnersRes.data.records || partnersRes.data);
        }
        if (programsRes.code === 200 && programsRes.data) {
          setPrograms(programsRes.data.records || programsRes.data);
        }
      } catch (err) {
        console.error('加载国际交流数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 默认数据
  const defaultPartners = [
    { id: 1, name: '亚琛工业大学', englishName: 'RWTH Aachen University', country: '德国' },
    { id: 2, name: '南洋理工大学', englishName: 'Nanyang Technological University', country: '新加坡' },
    { id: 3, name: '早稻田大学', englishName: 'Waseda University', country: '日本' },
    { id: 4, name: '悉尼科技大学', englishName: 'University of Technology Sydney', country: '澳大利亚' },
    { id: 5, name: '滑铁卢大学', englishName: 'University of Waterloo', country: '加拿大' },
    { id: 6, name: '代尔夫特理工', englishName: 'TU Delft', country: '荷兰' },
    { id: 7, name: '首尔大学', englishName: 'Seoul National University', country: '韩国' },
    { id: 8, name: '米兰理工大学', englishName: 'Politecnico di Milano', country: '意大利' },
  ];

  const defaultPrograms = [
    { id: 1, name: '“2+2”双学位项目', type: '双学位', description: '前两年在校学习，后两年赴海外合作院校，毕业获双学位。' },
    { id: 2, name: '学期交换生计划', type: '学期交换', description: '赴海外知名高校进行为期一学期的课程学习与学分互认。' },
    { id: 3, name: '暑期国际学术营', type: '暑期项目', description: '利用暑假时间参与海外名校组织的短期学术研讨与文化交流。' },
  ];

  const displayPartners = partners.length > 0 ? partners : defaultPartners;
  const displayPrograms = programs.length > 0 ? programs : defaultPrograms;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar 
        title="合作交流" 
        subtitle="International" 
        items={sidebarItems} 
        activeId={activeId} 
        setActiveId={setActiveId} 
      />
      
      <div className="flex-1 space-y-16">
        {/* Hero Section */}
        <header className="relative overflow-hidden rounded-2xl min-h-[350px] flex items-center p-12 academic-shadow">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtaq7aDftgsSyxoxqtWv0nJwLpi-LDxX6fEQ&s" 
            alt="国际交流" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#003461]/70" />
          <div className="relative z-10 max-w-2xl text-white">
            <h1 className="font-headline text-5xl font-extrabold leading-tight mb-6">连接世界，<br/>共创未来</h1>
            <p className="text-white/70 text-lg mb-8">内蒙古电子信息大学积极推进国际化办学进程，与全球30多个国家和地区的百余所高校建立了深度合作关系。</p>
            <div className="flex gap-4">
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform">
                查看合作地图
              </button>
            </div>
          </div>
        </header>

        {/* Partners Grid */}
        <section>
          <div className="flex items-end justify-between mb-8 border-l-4 border-secondary pl-6">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface">全球合作伙伴</h2>
              <p className="text-on-surface-variant mt-1">Global Academic Network</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {loading ? (
              <div className="col-span-4 text-center py-12">加载中...</div>
            ) : (
              displayPartners.map((partner) => (
                <div key={partner.id} className="bg-white p-6 rounded-xl border border-outline-variant/10 flex flex-col items-center justify-center text-center academic-shadow hover:border-primary transition-all group">
                  <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-primary font-bold mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    {partner.name[0]}
                  </div>
                  <h4 className="font-bold text-sm text-on-surface">{partner.name}</h4>
                  <p className="text-xs text-on-surface-variant mt-1">{partner.country}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Exchange Programs */}
        <section className="bg-surface-container-low rounded-2xl p-10 academic-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-6">交换生项目</h2>
              <div className="space-y-6">
                {loading ? (
                  <div className="text-center py-8">加载中...</div>
                ) : (
                  displayPrograms.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary">
                        <ArrowRight size={14} />
                      </div>
                      <div>
                        <h4 className="font-bold text-on-surface">{item.name}</h4>
                        <p className="text-sm text-on-surface-variant">{item.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHz4amtjwgDczMDuow5ZhyJtQ4lXuciNPnmuS71Az53Y2xMtx2vpr9N_Fl9ZsrQDN0HAZvluzfzyjGcs3nuReYhFIM6MDuugwESIYNolMmvPe2j8PfEpDnkL2N0NqPDzevPbNEiZ44LZU7vgc046B3LV9sKdhgVv_-l6lQOnb-D40bU0_zaOVnCZuMe_54fG1RscUiuGb7H0rRVizd8zRGllupUYBDfNo2-X7gWTU26hQW4tXDRKaSPvzzIuz2tRJpqxhStyIjkzms" 
                alt="Exchange" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
