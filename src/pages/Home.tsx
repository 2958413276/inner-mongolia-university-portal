import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Newspaper, Bell, Users, BookOpen, Cpu, Rocket, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';

interface NewsItem {
  id: number;
  title: string;
  subtitle?: string;
  summary?: string;
  coverImage?: string;
  author?: string;
  source?: string;
  views?: number;
  publishedAt?: string;
}

interface AnnouncementItem {
  id: number;
  title: string;
  publisher?: string;
  publishedAt?: string;
}

interface FacultyItem {
  id: number;
  name: string;
  title: string;
  photoUrl?: string;
  avatar?: string;
  researchArea?: string;
}

export const Home: React.FC = () => {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [facultyList, setFacultyList] = useState<FacultyItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [newsRes, annoRes, facultyRes] = await Promise.all([
          api.news(1, 4),
          api.announcements(1, 5),
          api.faculty(1, 4),
        ]);
        
        if (newsRes.code === 200 && newsRes.data?.records) setNewsList(newsRes.data.records);
        if (annoRes.code === 200 && annoRes.data?.records) setAnnouncements(annoRes.data.records);
        if (facultyRes.code === 200 && facultyRes.data?.records) setFacultyList(facultyRes.data.records);
      } catch (err) {
        console.error('加载数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  // 格式化日期
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  // 默认数据（当API失败时使用）
  const defaultNews: NewsItem[] = [
    { id: 1, title: '我校科研团队在人工智能边缘计算领域取得重大进展', subtitle: '电子工程学院最新研究成果发表于《Nature Electronics》', coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', author: '张建国', publishedAt: '2024-05-18' },
    { id: 2, title: '2024年春季学期校园文化艺术节盛大开幕', subtitle: '展现青春风采，传承文化精髓', publishedAt: '2024-05-20' },
    { id: 3, title: '校领导会见来访的德国亚琛工业大学代表团', subtitle: '深化中德合作，推进联合研究', publishedAt: '2024-05-18' },
  ];

  const defaultAnnouncements: AnnouncementItem[] = [
    { id: 1, title: '关于2024年度研究生奖学金评定工作的通知', publisher: '教务处', publishedAt: '2024-05-22' },
    { id: 2, title: '内蒙古电子信息大学2024年公开招聘优秀教师公告', publisher: '人事处', publishedAt: '2024-05-20' },
    { id: 3, title: '校园公共实验室设备维护停用通告', publisher: '资产管理中心', publishedAt: '2024-05-15' },
  ];

  const defaultFaculty: FacultyItem[] = [
    { id: 1, name: '张建国 教授', title: '博士生导师', researchArea: '自治区“北疆英才”，主要从事嵌入式系统与智能硬件研究。', photoUrl: 'https://via.placeholder.com/200' },
    { id: 2, name: '李晓芳 教授', title: '软件学院院长', researchArea: '教育部软件工程教学指导委员会委员，主持多项国家级课题。', photoUrl: 'https://via.placeholder.com/200' },
    { id: 3, name: '王志强 博士', title: '杰出中青年学者', researchArea: '专注于密码学与网络安全，曾获自治区自然科学一等奖。', photoUrl: 'https://via.placeholder.com/200' },
    { id: 4, name: '陈思 教授', title: '人工智能学科带头人', researchArea: '主要研究计算机视觉与无人系统，多项成果应用于智慧城市。', photoUrl: 'https://via.placeholder.com/200' },
  ];

  // 使用API数据或默认数据
  const displayNews = newsList.length > 0 ? newsList : defaultNews;
  const displayAnnouncements = announcements.length > 0 ? announcements : defaultAnnouncements;
  const displayFaculty = facultyList.length > 0 ? facultyList : defaultFaculty;

  if (loading) {
    return <div className="flex justify-center py-20">加载中...</div>;
  }

  return (
    <div className="space-y-20">
      {/* Hero Section - 保持不变 */}
      <section className="relative w-full h-[80vh] min-h-[600px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920" 
          alt="Campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 max-w-2xl leading-tight font-headline"
          >
            博学 躬行 <br/><span className="text-primary-container">明德 尚理</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-light mb-8 max-w-xl text-surface-container-highest"
          >
            引领电子信息前沿，培养新一代智慧工匠。在数字时代的浪潮中，探索知识的无尽边界。
          </motion.p>
          <div className="flex gap-4">
            <button className="bg-gradient-to-r from-secondary to-primary px-8 py-4 rounded-lg font-bold shadow-lg hover:translate-y-[-2px] transition-all">
              探索校园
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-lg font-bold hover:bg-white/20 transition-all">
              了解更多
            </button>
          </div>
        </div>
      </section>

      {/* News & Announcements - 动态数据 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <div className="flex justify-between items-end border-l-4 border-secondary pl-6">
            <div>
              <h2 className="text-3xl font-bold text-primary font-headline">内电新闻</h2>
              <p className="text-on-surface-variant font-medium">University Highlights & News</p>
            </div>
            <a href="#" className="text-primary font-semibold hover:underline flex items-center gap-1">
              更多动态 <ArrowRight size={16} />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 头条新闻 */}
            {displayNews[0] && (
              <article className="bg-surface-container-lowest rounded-lg overflow-hidden academic-shadow group">
                <div className="aspect-[16/9] overflow-hidden">
                  <img 
                    src={displayNews[0].coverImage || 'https://via.placeholder.com/600x340'} 
                    alt={displayNews[0].title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-secondary tracking-widest uppercase mb-2 block">
                    {displayNews[0].source || '校园新闻'}
                  </span>
                  <h3 className="text-xl font-bold text-on-surface leading-snug mb-3 group-hover:text-primary transition-colors">
                    {displayNews[0].title}
                  </h3>
                  <p className="text-on-surface-variant text-sm line-clamp-2">
                    {displayNews[0].summary || displayNews[0].subtitle || '暂无摘要'}
                  </p>
                </div>
              </article>
            )}

            {/* 新闻列表 */}
            <div className="space-y-6">
              {displayNews.slice(1).map((item) => (
                <div key={item.id} className="flex gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 w-24 h-24 bg-surface-container rounded-lg overflow-hidden">
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary">
                      <Newspaper size={32} />
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-secondary">{item.source || '校园新闻'}</span>
                    <h4 className="font-bold text-on-surface leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-outline mt-1">{formatDate(item.publishedAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 公告 - 动态数据 */}
        <aside className="col-span-12 lg:col-span-4 bg-surface-container-low p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2 font-headline">
            <Bell className="text-secondary" /> 信息公告
          </h3>
          <div className="space-y-6">
            {displayAnnouncements.slice(0, 3).map((item) => {
              const date = item.publishedAt ? new Date(item.publishedAt) : new Date();
              return (
                <div key={item.id} className="group cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-container text-on-primary-container p-2 rounded text-center min-w-[3.5rem]">
                      <span className="block text-lg font-bold">{date.getDate()}</span>
                      <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">
                        {date.toLocaleString('en', { month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-on-surface group-hover:text-secondary transition-colors leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs text-outline mt-1">{item.publisher || '学校发布'} | 点击查看详情</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="w-full mt-8 border-2 border-outline/20 py-3 rounded-lg text-sm font-bold text-primary hover:bg-white hover:border-primary transition-all">
            查看全部公告
          </button>
        </aside>
      </section>

      {/* Special Features - 保持不变 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-primary font-headline">专题专栏</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 md:row-span-2 relative group rounded-xl overflow-hidden academic-shadow min-h-[400px]">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCXmh6SdnA0JpHbBmhE8m8256bNmAKdkEZVQ&s" 
              alt="大数据课程" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003461]/90 via-[#003461]/50 to-transparent" />
            <div className="relative z-10 p-8 h-full flex flex-col justify-end text-white">
              <h3 className="text-3xl font-bold mb-4 font-headline">大数据课程</h3>
              <p className="opacity-80 mb-6">从Hadoop生态到实时流处理，掌握海量数据背后的智慧。</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden">
            <img 
              src="https://beecrowd.com/wp-content/uploads/2024/04/2023-06-01-Java.jpg" 
              alt="Java课程" 
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">Java课程</h3>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ54ei59gBdVLIoOY_yC0LWZCHsemwpPAoTag&s" 
              alt="AI课程" 
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">AI课程</h3>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPXnp7hrxcG7EY8e1qG_4gFtJ5OXnraUMLrw&s" 
              alt="前端课程" 
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">前端课程</h3>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTue1b9OkLHPbO1aoA0b5uhrUfHCpZHBcj6yw&s" 
              alt="智能运维课程" 
              className="w-full h-32 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-3">智能运维课程</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty - 动态数据 */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl font-extrabold text-primary font-headline">师资情况</h2>
              <p className="text-on-surface-variant">名师荟萃，薪火相传</p>
            </div>
            <button className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-sm shadow-md">
              查看全部专家
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayFaculty.map((prof) => (
              <div key={prof.id} className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white academic-shadow">
                    <img 
                      src={prof.avatar || prof.photoUrl || 'https://via.placeholder.com/200'} 
                      alt={prof.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=No+Image'; }}
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white">
                    <CheckCircle2 size={20} />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-primary font-headline">{prof.name}</h4>
                <p className="text-sm text-secondary font-bold mb-3">{prof.title}</p>
                <p className="text-xs text-on-surface-variant px-4">{prof.researchArea || '研究方向待定'}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};