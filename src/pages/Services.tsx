import React, { useEffect, useState } from 'react';
import { Sidebar } from './Admissions';
import { Smartphone, ShieldCheck, CreditCard, Wifi, BookOpen, User, HelpCircle, Zap } from 'lucide-react';
import { api } from '../lib/api';

interface Service {
  id: number;
  name: string;
  categoryCode: string;
}

export const Services: React.FC = () => {
  const [activeId, setActiveId] = useState('one-stop');
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarItems = [
    { id: 'one-stop', label: '一站式服务', icon: <Zap size={18} /> },
    { id: 'it', label: '信息化服务', icon: <Wifi size={18} /> },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.services(activeId);
        if (res.code === 200 && res.data) {
          setServices(res.data.records || res.data);
        }
      } catch (err) {
        console.error('加载服务数据失败:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [activeId]);

  // 默认数据
  const defaultServices = [
    { id: 1, name: '个人中心', categoryCode: 'one-stop' },
    { id: 2, name: '教务系统', categoryCode: 'one-stop' },
    { id: 3, name: '校园卡充值', categoryCode: 'one-stop' },
    { id: 4, name: '网络报修', categoryCode: 'it' },
  ];

  const displayServices = services.length > 0 ? services : defaultServices.filter(s => s.categoryCode === activeId || activeId === 'one-stop');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
      <Sidebar title="服务大厅" subtitle="Services" items={sidebarItems} activeId={activeId} setActiveId={setActiveId} />
      <div className="flex-1 space-y-12">
        <div className="relative rounded-xl overflow-hidden academic-shadow min-h-[200px]">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-LHX7SeRcFCP6ZJ8KdPUZHa264zzSRSTWow&s" 
            alt="智慧校园" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 p-12 text-white">
            <h1 className="text-4xl font-bold font-headline mb-4">智慧校园，触手可及</h1>
            <p className="opacity-70">集成教务、财务、生活、办公等全场景服务。</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-4 text-center py-12">加载中...</div>
          ) : (
            displayServices.map((service) => (
              <div key={service.id} className="bg-white p-6 rounded-xl flex flex-col items-center text-center academic-shadow">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4"><User size={24} /></div>
                <span className="font-bold text-sm">{service.name}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
