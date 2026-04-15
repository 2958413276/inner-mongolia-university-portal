-- ============================================================
-- 内蒙古电子信息职业技术学院门户网站 - MySQL数据库设计
-- ============================================================
-- 数据库: university_portal
-- 字符集: utf8mb4
-- 排序规则: utf8mb4_unicode_ci
-- ============================================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS university_portal 
    DEFAULT CHARACTER SET utf8mb4 
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE university_portal;

-- ============================================================
-- 1. 用户系统表
-- ============================================================

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码(加密存储)',
    email VARCHAR(100) NOT NULL UNIQUE COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '手机号',
    real_name VARCHAR(50) COMMENT '真实姓名',
    avatar VARCHAR(255) COMMENT '头像URL',
    user_type TINYINT NOT NULL DEFAULT 1 COMMENT '用户类型: 1-学生, 2-教师, 3-管理员, 4-访客',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-禁用, 1-正常',
    last_login_at DATETIME COMMENT '最后登录时间',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_user_type (user_type),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 用户角色表
CREATE TABLE IF NOT EXISTS roles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '角色ID',
    role_name VARCHAR(50) NOT NULL UNIQUE COMMENT '角色名称',
    role_code VARCHAR(50) NOT NULL UNIQUE COMMENT '角色编码',
    description VARCHAR(255) COMMENT '角色描述',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='角色表';

-- 用户角色关联表
CREATE TABLE IF NOT EXISTS user_roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
    role_id INT UNSIGNED NOT NULL COMMENT '角色ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_role (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户角色关联表';

-- ============================================================
-- 2. 新闻资讯模块
-- ============================================================

-- 新闻分类表
CREATE TABLE IF NOT EXISTS news_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '分类ID',
    name VARCHAR(50) NOT NULL COMMENT '分类名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '分类编码',
    description VARCHAR(255) COMMENT '分类描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-禁用, 1-启用',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_code (code),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='新闻分类表';

-- 新闻表
CREATE TABLE IF NOT EXISTS news (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '新闻ID',
    category_id INT UNSIGNED NOT NULL COMMENT '分类ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    subtitle VARCHAR(500) COMMENT '副标题',
    summary TEXT COMMENT '摘要',
    content LONGTEXT COMMENT '内容(HTML)',
    cover_image VARCHAR(500) COMMENT '封面图片URL',
    author VARCHAR(50) COMMENT '作者',
    source VARCHAR(100) COMMENT '来源',
    views INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览次数',
    is_top TINYINT NOT NULL DEFAULT 0 COMMENT '是否置顶: 0-否, 1-是',
    is_hot TINYINT NOT NULL DEFAULT 0 COMMENT '是否热门: 0-否, 1-是',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-草稿, 1-已发布, 2-已下线',
    published_at DATETIME COMMENT '发布时间',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category_id (category_id),
    INDEX idx_status (status),
    INDEX idx_is_top (is_top),
    INDEX idx_is_hot (is_hot),
    INDEX idx_published_at (published_at),
    FULLTEXT INDEX idx_title_content (title, content),
    FOREIGN KEY (category_id) REFERENCES news_categories(id) ON DELETE RESTRICT,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='新闻表';

-- 公告表
CREATE TABLE IF NOT EXISTS announcements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '公告ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    content TEXT COMMENT '内容',
    dept_name VARCHAR(100) COMMENT '发布部门',
    priority TINYINT NOT NULL DEFAULT 0 COMMENT '优先级: 0-普通, 1-重要, 2-紧急',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-草稿, 1-已发布',
    start_date DATE COMMENT '生效日期',
    end_date DATE COMMENT '失效日期',
    views INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览次数',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_start_date (start_date),
    INDEX idx_end_date (end_date),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公告表';

-- ============================================================
-- 3. 组织架构模块
-- ============================================================

-- 部门类型表
CREATE TABLE IF NOT EXISTS department_types (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '类型ID',
    name VARCHAR(50) NOT NULL COMMENT '类型名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '类型编码: teaching-教学单位, admin-党政机构, direct-直属单位, support-教辅机构',
    description VARCHAR(255) COMMENT '类型描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='部门类型表';

-- 部门表
CREATE TABLE IF NOT EXISTS departments (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '部门ID',
    parent_id INT UNSIGNED DEFAULT NULL COMMENT '父部门ID',
    type_id INT UNSIGNED NOT NULL COMMENT '部门类型ID',
    name VARCHAR(100) NOT NULL COMMENT '部门名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '部门编码',
    description TEXT COMMENT '部门描述',
    responsibilities TEXT COMMENT '主要职责',
    phone VARCHAR(20) COMMENT '联系电话',
    email VARCHAR(100) COMMENT '邮箱',
    office_location VARCHAR(200) COMMENT '办公地点',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-禁用, 1-正常',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_parent_id (parent_id),
    INDEX idx_type_id (type_id),
    INDEX idx_code (code),
    INDEX idx_status (status),
    FOREIGN KEY (parent_id) REFERENCES departments(id) ON DELETE SET NULL,
    FOREIGN KEY (type_id) REFERENCES department_types(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='部门表';

-- 教职工表
CREATE TABLE IF NOT EXISTS faculty (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '教职工ID',
    user_id BIGINT UNSIGNED UNIQUE COMMENT '关联用户ID',
    department_id INT UNSIGNED COMMENT '所属部门ID',
    employee_no VARCHAR(20) NOT NULL UNIQUE COMMENT '工号',
    name VARCHAR(50) NOT NULL COMMENT '姓名',
    gender TINYINT COMMENT '性别: 0-女, 1-男',
    title VARCHAR(50) COMMENT '职称: 教授, 副教授, 讲师等',
    position VARCHAR(50) COMMENT '职务',
    education VARCHAR(20) COMMENT '学历',
    degree VARCHAR(20) COMMENT '学位',
    research_area TEXT COMMENT '研究方向',
    bio TEXT COMMENT '个人简介',
    avatar VARCHAR(500) COMMENT '照片URL',
    email VARCHAR(100) COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '电话',
    is_excellent TINYINT NOT NULL DEFAULT 0 COMMENT '是否优秀教师: 0-否, 1-是',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-离职, 1-在职',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_department_id (department_id),
    INDEX idx_employee_no (employee_no),
    INDEX idx_is_excellent (is_excellent),
    INDEX idx_status (status),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='教职工表';

-- ============================================================
-- 4. 招生就业模块
-- ============================================================

-- 招生类别表
CREATE TABLE IF NOT EXISTS admission_types (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '类别ID',
    name VARCHAR(50) NOT NULL COMMENT '类别名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '类别编码: undergraduate-本科, junior-专科, adult-成人教育',
    description VARCHAR(255) COMMENT '类别描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='招生类别表';

-- 招生信息表
CREATE TABLE IF NOT EXISTS admissions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '招生信息ID',
    type_id INT UNSIGNED NOT NULL COMMENT '招生类别ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    subtitle VARCHAR(500) COMMENT '副标题',
    content LONGTEXT COMMENT '内容',
    brochure_url VARCHAR(500) COMMENT '招生简章PDF链接',
    enrollment_plan INT UNSIGNED COMMENT '招生计划人数',
    application_start DATE COMMENT '报名开始日期',
    application_end DATE COMMENT '报名结束日期',
    exam_date DATE COMMENT '考试日期',
    score_line DECIMAL(5,2) COMMENT '录取分数线',
    contact_phone VARCHAR(50) COMMENT '咨询电话',
    contact_email VARCHAR(100) COMMENT '咨询邮箱',
    views INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览次数',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-草稿, 1-已发布',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    published_at DATETIME COMMENT '发布时间',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type_id (type_id),
    INDEX idx_status (status),
    INDEX idx_application_dates (application_start, application_end),
    FOREIGN KEY (type_id) REFERENCES admission_types(id) ON DELETE RESTRICT,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='招生信息表';

-- 专业表
CREATE TABLE IF NOT EXISTS majors (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '专业ID',
    code VARCHAR(20) NOT NULL UNIQUE COMMENT '专业代码',
    name VARCHAR(100) NOT NULL COMMENT '专业名称',
    english_name VARCHAR(200) COMMENT '英文名称',
    degree_type VARCHAR(20) COMMENT '学位类型: 工学学士, 理学学士等',
    duration TINYINT COMMENT '学制(年)',
    department_id INT UNSIGNED COMMENT '所属院系ID',
    description TEXT COMMENT '专业介绍',
    features TEXT COMMENT '专业特色',
    career_prospects TEXT COMMENT '就业前景',
    enrollment_quota INT UNSIGNED COMMENT '招生名额',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-停招, 1-招生中',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_department_id (department_id),
    INDEX idx_status (status),
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='专业表';

-- 历年分数线表
CREATE TABLE IF NOT EXISTS score_lines (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '记录ID',
    major_id INT UNSIGNED NOT NULL COMMENT '专业ID',
    year YEAR NOT NULL COMMENT '年份',
    province VARCHAR(50) NOT NULL COMMENT '省份',
    batch VARCHAR(20) COMMENT '批次: 本科一批, 本科二批等',
    min_score INT UNSIGNED COMMENT '最低分',
    avg_score INT UNSIGNED COMMENT '平均分',
    max_score INT UNSIGNED COMMENT '最高分',
    min_rank INT UNSIGNED COMMENT '最低位次',
    enrollment_num INT UNSIGNED COMMENT '录取人数',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_major_id (major_id),
    INDEX idx_year (year),
    INDEX idx_province (province),
    FOREIGN KEY (major_id) REFERENCES majors(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='历年分数线表';

-- 招聘会表
CREATE TABLE IF NOT EXISTS job_fairs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '招聘会ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    type VARCHAR(50) COMMENT '类型: 专场招聘会, 双选会, 宣讲会',
    company_name VARCHAR(200) COMMENT '企业名称',
    location VARCHAR(200) NOT NULL COMMENT '举办地点',
    start_time DATETIME NOT NULL COMMENT '开始时间',
    end_time DATETIME COMMENT '结束时间',
    description TEXT COMMENT '招聘会描述',
    requirements TEXT COMMENT '参会要求',
    contact_person VARCHAR(50) COMMENT '联系人',
    contact_phone VARCHAR(20) COMMENT '联系电话',
    max_companies INT UNSIGNED COMMENT '最多参展企业数',
    registered_companies INT UNSIGNED DEFAULT 0 COMMENT '已报名企业数',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-已取消, 1-筹备中, 2-进行中, 3-已结束',
    views INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览次数',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_start_time (start_time),
    INDEX idx_type (type),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='招聘会表';

-- 就业统计表
CREATE TABLE IF NOT EXISTS employment_stats (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '统计ID',
    year YEAR NOT NULL COMMENT '毕业年份',
    total_graduates INT UNSIGNED NOT NULL COMMENT '毕业生总数',
    employed_count INT UNSIGNED COMMENT '就业人数',
    employment_rate DECIMAL(5,2) COMMENT '就业率(%)',
    further_study_count INT UNSIGNED COMMENT '升学人数',
    further_study_rate DECIMAL(5,2) COMMENT '升学率(%)',
    entrepreneurship_count INT UNSIGNED COMMENT '创业人数',
    avg_salary DECIMAL(10,2) COMMENT '平均薪资',
    fortune500_count INT UNSIGNED COMMENT '世界500强签约人数',
    fortune500_rate DECIMAL(5,2) COMMENT '世界500强签约率(%)',
    report_url VARCHAR(500) COMMENT '就业质量报告链接',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_year (year),
    INDEX idx_year (year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='就业统计表';

-- ============================================================
-- 5. 人才培养模块
-- ============================================================

-- 培养层次表
CREATE TABLE IF NOT EXISTS education_levels (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '层次ID',
    name VARCHAR(50) NOT NULL COMMENT '层次名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '层次编码: undergrad-本科, grad-研究生, vocational-高职',
    description VARCHAR(255) COMMENT '层次描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='培养层次表';

-- 培养方案表
CREATE TABLE IF NOT EXISTS training_programs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '方案ID',
    level_id INT UNSIGNED NOT NULL COMMENT '培养层次ID',
    major_id INT UNSIGNED NOT NULL COMMENT '专业ID',
    name VARCHAR(200) NOT NULL COMMENT '方案名称',
    version VARCHAR(20) COMMENT '版本号',
    description TEXT COMMENT '方案描述',
    objectives TEXT COMMENT '培养目标',
    duration TINYINT COMMENT '学制(年)',
    total_credits INT UNSIGNED COMMENT '总学分',
    core_courses TEXT COMMENT '核心课程',
    features TEXT COMMENT '培养特色',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-停用, 1-启用',
    effective_date DATE COMMENT '生效日期',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_level_id (level_id),
    INDEX idx_major_id (major_id),
    INDEX idx_status (status),
    FOREIGN KEY (level_id) REFERENCES education_levels(id) ON DELETE RESTRICT,
    FOREIGN KEY (major_id) REFERENCES majors(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='培养方案表';

-- 学生成就表
CREATE TABLE IF NOT EXISTS student_achievements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '成就ID',
    title VARCHAR(200) NOT NULL COMMENT '成就标题',
    student_name VARCHAR(50) COMMENT '学生姓名',
    major_id INT UNSIGNED COMMENT '专业ID',
    achievement_type VARCHAR(50) COMMENT '成就类型: 竞赛获奖, 论文发表, 专利, 创业等',
    award_name VARCHAR(200) COMMENT '奖项名称',
    award_level VARCHAR(50) COMMENT '奖项级别: 国家级, 省级, 校级',
    award_date DATE COMMENT '获奖日期',
    description TEXT COMMENT '成就描述',
    image_urls JSON COMMENT '相关图片URL数组',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-隐藏, 1-展示',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_major_id (major_id),
    INDEX idx_achievement_type (achievement_type),
    INDEX idx_award_level (award_level),
    INDEX idx_status (status),
    FOREIGN KEY (major_id) REFERENCES majors(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='学生成就表';

-- ============================================================
-- 6. 科学研究模块
-- ============================================================

-- 实验室/研究中心表
CREATE TABLE IF NOT EXISTS research_labs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '实验室ID',
    name VARCHAR(200) NOT NULL COMMENT '实验室名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '实验室编码',
    type VARCHAR(50) COMMENT '类型: 重点实验室, 工程中心, 联合实验室',
    level VARCHAR(50) COMMENT '级别: 国家级, 省部级, 校级',
    department_id INT UNSIGNED COMMENT '所属院系ID',
    director_id BIGINT UNSIGNED COMMENT '负责人ID(教职工)',
    description TEXT COMMENT '实验室简介',
    research_areas TEXT COMMENT '研究方向',
    equipment TEXT COMMENT '主要设备',
    achievements TEXT COMMENT '主要成果',
    location VARCHAR(200) COMMENT '实验室地点',
    website VARCHAR(200) COMMENT '网站链接',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-停用, 1-运行中',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_department_id (department_id),
    INDEX idx_director_id (director_id),
    INDEX idx_type (type),
    INDEX idx_level (level),
    INDEX idx_status (status),
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
    FOREIGN KEY (director_id) REFERENCES faculty(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='实验室表';

-- 科研项目表
CREATE TABLE IF NOT EXISTS research_projects (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '项目ID',
    project_no VARCHAR(50) NOT NULL UNIQUE COMMENT '项目编号',
    name VARCHAR(200) NOT NULL COMMENT '项目名称',
    type VARCHAR(50) COMMENT '项目类型: 国家自然科学基金, 省部级项目, 横向课题等',
    level VARCHAR(50) COMMENT '项目级别: 国家级, 省部级, 市厅级, 校级',
    source VARCHAR(100) COMMENT '项目来源',
    funding DECIMAL(12,2) COMMENT '资助金额(万元)',
    start_date DATE COMMENT '开始日期',
    end_date DATE COMMENT '结束日期',
    principal_id BIGINT UNSIGNED COMMENT '项目负责人ID',
    members TEXT COMMENT '项目成员(逗号分隔)',
    description TEXT COMMENT '项目简介',
    achievements TEXT COMMENT '研究成果',
    status TINYINT NOT NULL DEFAULT 0 COMMENT '状态: 0-申报中, 1-进行中, 2-已结题',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_principal_id (principal_id),
    INDEX idx_type (type),
    INDEX idx_level (level),
    INDEX idx_status (status),
    INDEX idx_start_date (start_date),
    FOREIGN KEY (principal_id) REFERENCES faculty(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='科研项目表';

-- 科研成果表
CREATE TABLE IF NOT EXISTS research_achievements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '成果ID',
    title VARCHAR(300) NOT NULL COMMENT '成果标题',
    type VARCHAR(50) COMMENT '成果类型: 论文, 专利, 著作, 获奖, 标准',
    authors TEXT COMMENT '作者/完成人',
    publish_date DATE COMMENT '发表/授权日期',
    journal_name VARCHAR(200) COMMENT '期刊名称',
    volume_issue VARCHAR(50) COMMENT '卷期',
    doi VARCHAR(100) COMMENT 'DOI',
    patent_no VARCHAR(50) COMMENT '专利号',
    patent_type VARCHAR(20) COMMENT '专利类型: 发明, 实用新型, 外观设计',
    award_name VARCHAR(200) COMMENT '获奖名称',
    award_level VARCHAR(50) COMMENT '获奖级别',
    project_id BIGINT UNSIGNED COMMENT '关联项目ID',
    description TEXT COMMENT '成果简介',
    attachment_url VARCHAR(500) COMMENT '附件链接',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-隐藏, 1-展示',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_project_id (project_id),
    INDEX idx_publish_date (publish_date),
    INDEX idx_status (status),
    FOREIGN KEY (project_id) REFERENCES research_projects(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='科研成果表';

-- ============================================================
-- 7. 国际交流模块
-- ============================================================

-- 合作院校表
CREATE TABLE IF NOT EXISTS partner_universities (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '院校ID',
    name VARCHAR(200) NOT NULL COMMENT '院校名称',
    english_name VARCHAR(300) COMMENT '英文名称',
    country VARCHAR(50) NOT NULL COMMENT '国家',
    city VARCHAR(100) COMMENT '城市',
    website VARCHAR(200) COMMENT '官网链接',
    logo_url VARCHAR(500) COMMENT '校徽URL',
    description TEXT COMMENT '院校简介',
    cooperation_fields TEXT COMMENT '合作领域',
    cooperation_start DATE COMMENT '合作开始日期',
    is_active TINYINT NOT NULL DEFAULT 1 COMMENT '是否活跃: 0-否, 1-是',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_country (country),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='合作院校表';

-- 交流项目表
CREATE TABLE IF NOT EXISTS exchange_programs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '项目ID',
    name VARCHAR(200) NOT NULL COMMENT '项目名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '项目编码',
    type VARCHAR(50) COMMENT '项目类型: 2+2双学位, 学期交换, 暑期项目, 联合培养',
    partner_id INT UNSIGNED COMMENT '合作院校ID',
    description TEXT COMMENT '项目描述',
    requirements TEXT COMMENT '申请条件',
    benefits TEXT COMMENT '项目收益',
    duration VARCHAR(50) COMMENT '项目时长',
    quota INT UNSIGNED COMMENT '名额',
    application_start DATE COMMENT '申请开始日期',
    application_end DATE COMMENT '申请截止日期',
    tuition_fee DECIMAL(10,2) COMMENT '学费',
    scholarship_info TEXT COMMENT '奖学金信息',
    contact_person VARCHAR(50) COMMENT '联系人',
    contact_email VARCHAR(100) COMMENT '联系邮箱',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-已停办, 1-招生中',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_partner_id (partner_id),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_application_dates (application_start, application_end),
    FOREIGN KEY (partner_id) REFERENCES partner_universities(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='交流项目表';

-- ============================================================
-- 8. 服务大厅模块
-- ============================================================

-- 服务分类表
CREATE TABLE IF NOT EXISTS service_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '分类ID',
    name VARCHAR(50) NOT NULL COMMENT '分类名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '分类编码',
    icon VARCHAR(50) COMMENT '图标名称',
    description VARCHAR(255) COMMENT '分类描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='服务分类表';

-- 服务事项表
CREATE TABLE IF NOT EXISTS services (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '服务ID',
    category_id INT UNSIGNED NOT NULL COMMENT '分类ID',
    name VARCHAR(100) NOT NULL COMMENT '服务名称',
    code VARCHAR(50) NOT NULL UNIQUE COMMENT '服务编码',
    description TEXT COMMENT '服务描述',
    required_materials TEXT COMMENT '所需材料',
    process TEXT COMMENT '办理流程',
    processing_time VARCHAR(100) COMMENT '办理时限',
    location VARCHAR(200) COMMENT '办理地点',
    contact_phone VARCHAR(20) COMMENT '咨询电话',
    online_url VARCHAR(500) COMMENT '在线办理链接',
    is_online TINYINT NOT NULL DEFAULT 0 COMMENT '是否可在线办理: 0-否, 1-是',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-停用, 1-正常',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    views INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '浏览次数',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category_id (category_id),
    INDEX idx_is_online (is_online),
    INDEX idx_status (status),
    FOREIGN KEY (category_id) REFERENCES service_categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='服务事项表';

-- ============================================================
-- 9. 系统配置模块
-- ============================================================

-- 轮播图表
CREATE TABLE IF NOT EXISTS banners (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '轮播图ID',
    title VARCHAR(200) COMMENT '标题',
    subtitle VARCHAR(500) COMMENT '副标题',
    image_url VARCHAR(500) NOT NULL COMMENT '图片URL',
    link_url VARCHAR(500) COMMENT '链接地址',
    position VARCHAR(50) NOT NULL DEFAULT 'home' COMMENT '位置: home-首页, admissions-招生等',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-隐藏, 1-显示',
    start_time DATETIME COMMENT '开始时间',
    end_time DATETIME COMMENT '结束时间',
    created_by BIGINT UNSIGNED COMMENT '创建人ID',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_position (position),
    INDEX idx_status (status),
    INDEX idx_sort_order (sort_order),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='轮播图表';

-- 友情链接表
CREATE TABLE IF NOT EXISTS friendly_links (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '链接ID',
    name VARCHAR(100) NOT NULL COMMENT '网站名称',
    url VARCHAR(500) NOT NULL COMMENT '网站链接',
    logo_url VARCHAR(500) COMMENT 'Logo URL',
    description VARCHAR(255) COMMENT '网站描述',
    sort_order INT NOT NULL DEFAULT 0 COMMENT '排序',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态: 0-禁用, 1-启用',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='友情链接表';

-- 系统配置表
CREATE TABLE IF NOT EXISTS system_configs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY COMMENT '配置ID',
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
    config_value TEXT COMMENT '配置值',
    description VARCHAR(255) COMMENT '配置描述',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';

-- ============================================================
-- 数据库设计完成
-- ============================================================
