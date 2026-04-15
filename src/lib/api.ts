const API_BASE = '/api';

interface ApiResponse {
  code: number;
  message?: string;
  data: any;
}

async function request(url: string, options?: RequestInit): Promise<ApiResponse> {
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      console.warn(`API请求失败: ${res.status} ${url}`);
      return { code: res.status, data: null };
    }
    return res.json();
  } catch (err) {
    console.warn(`API请求异常: ${url}`, err);
    return { code: 500, data: null };
  }
}

export const api = {
  // 首页
  news: (page = 1, size = 10) => request(`/news?page=${page}&size=${size}`),
  announcements: (page = 1, size = 10) => request(`/announcements?page=${page}&size=${size}`),
  banners: () => request('/banners'),
  faculty: (page = 1, size = 8) => request(`/faculty?page=${page}&size=${size}`),
  
  // 组织机构
  departments: (type?: string) => request(`/departments${type ? `?type=${type}` : ''}`),
  departmentTypes: () => request('/department-types'),
  
  // 科学研究
  researchLabs: () => request('/research-labs'),
  researchProjects: (page = 1, size = 10) => request(`/research-projects?page=${page}&size=${size}`),
  researchAchievements: (page = 1, size = 10) => request(`/research-achievements?page=${page}&size=${size}`),
  
  // 国际交流
  partnerUniversities: () => request('/partner-universities'),
  exchangePrograms: () => request('/exchange-programs'),
  
  // 招生就业
  admissions: (type?: string) => request(`/admissions${type ? `?type=${type}` : ''}`),
  majors: () => request('/majors'),
  scoreLines: (majorId?: number) => request(`/score-lines${majorId ? `?majorId=${majorId}` : ''}`),
  jobFairs: (page = 1, size = 10) => request(`/job-fairs?page=${page}&size=${size}`),
  employmentStats: () => request('/employment-stats'),
  
  // 人才培养
  trainingPrograms: () => request('/training-programs'),
  studentAchievements: (page = 1, size = 10) => request(`/student-achievements?page=${page}&size=${size}`),
  
  // 服务大厅
  services: (category?: string) => request(`/services${category ? `?category=${category}` : ''}`),
  serviceCategories: () => request('/service-categories'),
};