import type { NavItem, ProfileCard, Project } from '../types';

export const navItems: NavItem[] = [
  { id: 'profile', number: '01', label: '个人信息', english: 'ABOUT ME' },
  { id: 'education', number: '02', label: '教育背景', english: 'EDUCATION' },
  { id: 'skills', number: '03', label: '专业技能', english: 'SKILLS' },
  { id: 'awards', number: '04', label: '荣誉奖项', english: 'AWARDS' },
  { id: 'internship', number: '05', label: '实习经历', english: 'INTERNSHIP' },
  { id: 'campus', number: '06', label: '校园经历', english: 'CAMPUS' },
  { id: 'works', number: '07', label: '查看作品', english: 'WORKS' },
];

export const profileCards: ProfileCard[] = [
  { label: '姓名', value: '李侠坤', meta: 'LI XIAKUN' },
  { label: '年龄', value: '25 岁', meta: 'AGE 25' },
  { label: '性别', value: '男', meta: 'MALE' },
  { label: '民族', value: '汉族', meta: 'HAN ETHNICITY' },
  { label: '联系电话', value: '19156846326', meta: 'PHONE NUMBER' },
  { label: '所在地', value: '广西南宁', meta: 'NANNING, GUANGXI' },
  { label: '邮箱', value: '2843453420@qq.com', meta: 'EMAIL ADDRESS' },
];

export const projects: Project[] = [
  {
    number: 'PROJECT 01',
    title: 'GALACTIC HUNTER',
    subtitle: '银河猎手',
    type: 'Web Game',
    role: '产品设计 / 前端开发',
    url: 'https://galactic-hunter-green.vercel.app/',
    tags: ['HTML', 'CSS', 'JavaScript'],
    features: ['经典雷霆战机玩法', '多种武器与道具系统', '关卡挑战与 BOSS 战', '流畅操作体验'],
  },
  {
    number: 'PROJECT 02',
    title: 'BITEMIND',
    subtitle: '今天吃什么',
    type: 'AI Product',
    role: '产品设计 / 用户体验 / AI 应用开发',
    url: 'https://bitemind.vercel.app/',
    tags: ['AI', 'UX', 'Prototype'],
    features: ['智能推荐算法', '多维度口味匹配', '个性化饮食偏好', '帮助用户快速做决定'],
  },
];

export const skillGroups = [
  {
    title: 'AI 能力',
    english: 'AI SYSTEM',
    list: ['AI 产品设计', 'Prompt Engineering', 'RAG 知识库应用', 'AI 工具应用'],
  },
  {
    title: '产品能力',
    english: 'PRODUCT SYSTEM',
    list: ['用户研究', '产品分析', '需求整理', '原型设计'],
  },
  {
    title: '数据能力',
    english: 'DATA SYSTEM',
    list: ['数据分析', 'SQL', 'Excel', '用户行为分析'],
  },
  {
    title: '技术能力',
    english: 'TECH FOUNDATION',
    list: ['HTML', 'CSS', 'JavaScript', '前端开发'],
  },
];

export const educationNodes = [
  {
    period: '2020-2024',
    school: '信阳农林学院',
    major: '工商管理 学士',
    degree: 'BACHELOR DEGREE',
    achievements: ['CET-6', '优秀学生干部', '三好学生'],
  },
  {
    period: '2024-2027',
    school: '广西大学',
    major: '公共管理 硕士',
    degree: 'MASTER DEGREE',
    achievements: ['研究生学业奖学金', '班级班长'],
  },
];

export const awards = [
  ['研究生学业奖学金', 'GRADUATE ACADEMIC SCHOLARSHIP', '研究生阶段学习表现突出，获得学业奖学金。'],
  ['本科优秀学生干部', 'OUTSTANDING STUDENT CADRE', '本科阶段参与学生组织与班级管理，获得优秀学生干部荣誉。'],
  ['三好学生', 'THREE-GOOD STUDENT', '本科阶段在学习、工作与综合素质方面表现稳定，获得三好学生称号。'],
  ['大学英语六级', 'COLLEGE ENGLISH TEST BAND 6', '通过 CET-6，具备较好的英文阅读、写作与资料检索能力。'],
];

export const internships = [
  {
    title: '广西智慧星球科技有限公司',
    role: 'AI 产品运营实习生',
    year: '2026',
    focus: ['AI 产品', '数据分析', '用户运营', 'RAG 应用'],
    tasks: [
      '搭建行为数据看板，分析留存、转化、付费。',
      '整理需求池，输出 15+ 条产品优化建议。',
      '运营 AI 内容体系，撰写教程与场景文案。',
      '协助 RAG 知识库配置测试。',
    ],
  },
  {
    title: '智联招聘',
    role: '产品运营实习生',
    year: '2024',
    focus: ['产品运营', '数据分析', '需求管理'],
    tasks: [
      '提取招聘业务用户行为数据，整理留存分析报表。',
      '收集平台功能反馈，整理用户需求文档。',
      '完成业务材料整理和运营支持。',
    ],
  },
  {
    title: '信阳市电商小镇',
    role: '直播运营实习生',
    year: '2024',
    focus: ['用户运营', '数据分析', '内容优化'],
    tasks: [
      '负责直播间整体运营。',
      '分析曝光、转化、GMV 等核心数据。',
      '根据用户反馈优化直播内容和运营策略。',
    ],
  },
];

export const campusRoles = [
  {
    title: '兼职辅导员',
    org: '广西大学',
    time: '2025.09 - 至今',
    focus: ['学生管理', '事务统筹', '沟通协调'],
    tasks: [
      '协助研究生日常管理与学风建设。',
      '对接学院与学生，统筹评奖、考勤、安全排查。',
      '处理学习、生活问题。',
    ],
  },
  {
    title: '班长',
    org: '广西大学',
    time: '2025.09 - 至今',
    focus: ['团队管理', '项目协调'],
    tasks: [
      '统筹 70 人研究生班级管理。',
      '主导 6 场学术跨部门协调活动。',
      '具备项目、多方利益协调经验。',
    ],
  },
  {
    title: '助教',
    org: '广西大学',
    time: '2025.09 - 至今',
    focus: ['数据分析', '需求洞察', '沟通能力'],
    tasks: [
      '负责班级成绩统计。',
      '开展学情数据分析。',
      '处理日常突发问题。',
    ],
  },
];
