import React from 'react';
import { Search, Bell, UserCircle, Menu, X, Globe, Mail, Phone, MapPin, Share2, QrCode } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: '首页' },
    { id: 'org', label: '组织机构' },
    { id: 'talent', label: '人才培养' },
    { id: 'research', label: '科学研究' },
    { id: 'admissions', label: '招生就业' },
    { id: 'services', label: '服务大厅' },
    { id: 'intl', label: '合作交流' },
  ];

  return (
    <header className="glass-nav sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <Globe size={24} />
            </div>
            <span className="text-xl font-bold tracking-tighter text-[#003461] font-headline hidden sm:block">
              内蒙古电子信息大学
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "text-sm font-semibold tracking-tight transition-all duration-200 pb-1 border-b-2",
                  activeTab === item.id
                    ? "text-[#B52426] border-[#B52426]"
                    : "text-[#424750] border-transparent hover:text-[#003461]"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden xl:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline size-4" />
              <input
                type="text"
                placeholder="搜索内容..."
                className="bg-surface-container-low border-none rounded-lg text-xs pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary w-48"
              />
            </div>
            <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
              合作交流
            </button>
            <div className="flex gap-2 lg:hidden">
               <Menu className="text-on-surface cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#CBDBF5] dark:bg-slate-900 w-full py-16 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-lg font-bold text-[#003461] dark:text-white mb-6 font-headline">内蒙古电子信息大学</div>
          <div className="space-y-3 text-xs text-[#424750] dark:text-slate-400 leading-relaxed">
            <p className="flex items-center gap-2"><MapPin size={14} /> 地址：内蒙古呼和浩特市赛罕区大学路</p>
            <p className="flex items-center gap-2"><Mail size={14} /> 邮编：010010</p>
            <p className="flex items-center gap-2"><Phone size={14} /> 电话：0471-1234567</p>
          </div>
        </div>
        
        <div>
          <h4 className="text-[#003461] dark:text-blue-200 font-bold mb-6 text-sm">快速链接</h4>
          <div className="flex flex-col gap-3">
            {['校园地图', '人才招聘', '校长信箱'].map(link => (
              <a key={link} href="#" className="text-xs text-[#424750] dark:text-slate-400 hover:text-[#003461] transition-colors">{link}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[#003461] dark:text-blue-200 font-bold mb-6 text-sm">相关政策</h4>
          <div className="flex flex-col gap-3">
            {['隐私政策', '法律声明', '版权保护'].map(link => (
              <a key={link} href="#" className="text-xs text-[#424750] dark:text-slate-400 hover:text-[#003461] transition-colors">{link}</a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <h4 className="text-[#003461] dark:text-blue-200 font-bold mb-6 text-sm">关注我们</h4>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-all academic-shadow">
              <Share2 size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-all academic-shadow">
              <QrCode size={18} />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-[#003461]/10 mt-12 pt-8 text-center">
        <p className="text-xs text-[#424750] dark:text-slate-400 tracking-wide">
          © 内蒙古电子信息大学 版权所有. 蒙ICP备05001234号
        </p>
      </div>
    </footer>
  );
};
