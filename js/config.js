/**
 * 江苏省丹阳高级中学 · 智慧校园 Demo 共享配置
 * 三端共用校名、导航与入口清单；业务页后续再接。
 */
window.DY = window.DY || {};

DY.SCHOOL = {
  name: '江苏省丹阳高级中学',
  nameEn: 'Danyang High School Of Jiangsu Province',
  short: '丹中',
  websiteLabel: '丹中官网',
  websiteUrl: '#',
  motto: '一训三风',
  mottoItems: [
    { label: '校训', value: '正谊明道，成德达材' },
    { label: '校风', value: '爱国 勤奋 创新' },
    { label: '教风', value: '爱生 博学 善教' },
    { label: '学风', value: '勤学 善思 进取' },
  ],
};

DY.USER = {
  teacher: { name: '苏诚', role: '教师', avatar: 'assets/teacher-avatar.svg' },
  admin: { name: '陈秀娟', role: '学校管理员', avatar: '管' },
  parentChild: { name: '陈思远', className: '高二(3)班', avatar: 'assets/student-avatar.svg' },
};

/** PC 顶栏一级导航（对齐现网截图） */
DY.PC_NAV = [
  { key: 'home', label: '首页', path: '#/home' },
  { key: 'family', label: '家校互动', path: '#/family/notice/inbox' },
  { key: 'office', label: '校园办公', path: '#/office/venue/today' },
  { key: 'av', label: '电教管理', path: '#/av/sms' },
  { key: 'logistics', label: '后勤管理', path: '#/logistics/asset' },
  { key: 'evaluation', label: '学生评价', path: '#/evaluation/class-eval/date' },
  { key: 'student', label: '学生管理', path: '#/student/leave-stats' },
  { key: 'safety', label: '安全管理', path: '#/safety/visit/stats' },
  { key: 'data', label: '数据平台', path: '#/data/users' },
  { key: 'system', label: '系统管理', path: '#/system/users' },
];

/**
 * 各一级栏目侧栏（对齐现网截图）
 * 物品领用 / 报修管理 现网有展开箭头但子项未截到 → 暂作一级入口，子菜单【待确认】
 */
DY.SIDEBARS = {
  family: [
    {
      key: 'notice',
      label: '通知公告',
      icon: 'notice',
      defaultOpen: true,
      children: [
        { key: 'inbox', label: '收通知', path: '#/family/notice/inbox' },
        { key: 'send', label: '发通知', path: '#/family/notice/send' },
        { key: 'all', label: '全部通知', path: '#/family/notice/all' },
        { key: 'class', label: '班级通知', path: '#/family/notice/class' },
        { key: 'send-stats', label: '发送统计', path: '#/family/notice/send-stats' },
        { key: 'read-stats', label: '阅读率统计', path: '#/family/notice/read-stats' },
        { key: 'archive', label: '归档数据', path: '#/family/notice/archive' },
        { key: 'parent-read-stats', label: '家长阅读率统计', path: '#/family/notice/parent-read-stats' },
      ],
    },
    { key: 'meal', label: '食谱订餐', icon: 'menu', path: '#/family/meal' },
    { key: 'leave-stats', label: '学生请假统计', icon: 'leave', path: '#/family/leave-stats' },
    { key: 'leave-board', label: '学生请假接离看板', icon: 'board', path: '#/family/leave-board' },
    { key: 'groups', label: '常用组', icon: 'meeting', path: '#/family/groups' },
  ],
  office: [
    {
      key: 'venue',
      label: '场馆预约',
      icon: 'venue',
      defaultOpen: true,
      children: [
        { key: 'today', label: '当日预约', path: '#/office/venue/today' },
        { key: 'mine', label: '我的预约', path: '#/office/venue/mine' },
        { key: 'audit', label: '资源审核', path: '#/office/venue/audit' },
        { key: 'stats', label: '资源预约统计', path: '#/office/venue/stats' },
      ],
    },
    { key: 'attendance', label: '教师出勤统计', icon: 'leaveOk', path: '#/office/attendance' },
    { key: 'docflow', label: '公文流转', icon: 'docflow', path: '#/office/docflow' },
    { key: 'patrol', label: '校园巡查', icon: 'inspect', path: '#/office/patrol' },
    { key: 'inspect-stats', label: '综合检查统计', icon: 'board', path: '#/office/inspect-stats' },
    { key: 'suggest', label: '建议箱处理', icon: 'suggest', path: '#/office/suggest' },
    { key: 'print', label: '印制管理', icon: 'print', path: '#/office/print' },
  ],
  av: [
    { key: 'sms', label: '短信管理', icon: 'sms', path: '#/av/sms' },
    { key: 'supply', label: '物品领用', icon: 'supply', path: '#/av/supply', pendingChildren: true },
    { key: 'repair', label: '报修管理', icon: 'repair', path: '#/av/repair', pendingChildren: true },
    { key: 'dorm', label: '宿舍管理', icon: 'dorm', path: '#/av/dorm' },
  ],
  logistics: [
    { key: 'asset', label: '小额资产管理', icon: 'supply', path: '#/logistics/asset' },
    { key: 'repair', label: '报修管理', icon: 'repair', path: '#/logistics/repair' },
  ],
  evaluation: [
    {
      key: 'class-eval',
      label: '班级评价统计',
      icon: 'eval',
      defaultOpen: true,
      children: [
        { key: 'date', label: '日期统计', path: '#/evaluation/class-eval/date' },
        { key: 'period', label: '时段统计', path: '#/evaluation/class-eval/period' },
      ],
    },
  ],
  student: [
    { key: 'leave-stats', label: '学生请假统计', icon: 'student', path: '#/student/leave-stats' },
    { key: 'leave-board', label: '学生请假接离看板', icon: 'board', path: '#/student/leave-board' },
  ],
  safety: [
    {
      key: 'visit',
      label: '访客预约统计',
      icon: 'visit',
      defaultOpen: true,
      children: [
        { key: 'stats', label: '预约统计', path: '#/safety/visit/stats' },
        { key: 'settings', label: '预约设置', path: '#/safety/visit/settings' },
      ],
    },
  ],
  data: [
    { key: 'users', label: '用户管理', icon: 'users', path: '#/data/users' },
    { key: 'course', label: '课程管理', icon: 'timetable', path: '#/data/course' },
    { key: 'dept', label: '部门管理', icon: 'org', path: '#/data/dept' },
    { key: 'subject', label: '学科管理', icon: 'dict', path: '#/data/subject' },
    { key: 'venue', label: '场地管理', icon: 'venue', path: '#/data/venue' },
    { key: 'school', label: '学校管理', icon: 'dorm', path: '#/data/school' },
    { key: 'seal', label: '公章管理', icon: 'audit', path: '#/data/seal' },
    { key: 'post', label: '岗位管理', icon: 'teacher', path: '#/data/post' },
    { key: 'assign-class', label: '分班管理', icon: 'student', path: '#/data/assign-class' },
    { key: 'curriculum', label: '课程体系', icon: 'menu', path: '#/data/curriculum' },
    { key: 'grade-class', label: '年级班级', icon: 'apps', path: '#/data/grade-class' },
    { key: 'enrollment', label: '学籍管理', icon: 'idcard', path: '#/data/enrollment' },
    { key: 'semester', label: '学期管理', icon: 'leave', path: '#/data/semester' },
    { key: 'alumni', label: '校友管理', icon: 'meeting', path: '#/data/alumni' },
    { key: 'temp-staff', label: '临时人员管理', icon: 'visit', path: '#/data/temp-staff' },
  ],
  system: [
    { key: 'users', label: '用户管理', icon: 'users', path: '#/system/users' },
    { key: 'teach', label: '教师任教设置', icon: 'teacher', path: '#/system/teach' },
    { key: 'dept-head', label: '部门主任', icon: 'org', path: '#/system/dept-head' },
    { key: 'hierarchy', label: '上下级管理', icon: 'org', path: '#/system/hierarchy' },
    { key: 'dict', label: '学校字典', icon: 'dict', path: '#/system/dict' },
    { key: 'settings', label: '系统设置', icon: 'settings', path: '#/system/settings' },
    { key: 'apps', label: '应用管理', icon: 'apps', path: '#/system/apps' },
    { key: 'module-analytics', label: '模块使用分析', icon: 'analytics', path: '#/system/module-analytics' },
    { key: 'user-analytics', label: '用户分析', icon: 'analytics', path: '#/system/user-analytics' },
    { key: 'invite', label: '邀请函', icon: 'invite', path: '#/system/invite' },
    { key: 'hardware', label: '硬件设备', icon: 'hardware', path: '#/system/hardware' },
    { key: 'face', label: '人脸库管理', icon: 'face', path: '#/system/face' },
    { key: 'logs', label: '日志管理', icon: 'log', path: '#/system/logs' },
    { key: 'export', label: '数据导出', icon: 'export', path: '#/system/export' },
  ],
};

/** @deprecated 兼容旧引用，等同 DY.SIDEBARS.family */
DY.FAMILY_SIDEBAR = DY.SIDEBARS.family;

/** 场馆当日预约演示资源名（对齐现网列表） */
DY.VENUE_RESOURCES = [
  '102报告厅', '103报告厅', '105报告厅',
  '8104公开课教室', '7104公开课教室', '6104公开课教室',
  '5401集备室 (1)', '319行政会议室', '中讲堂', '科技报告厅',
  '8202会议室', '7204会议室',
];

/** 访客预约演示行 */
DY.VISIT_DEMO_ROWS = [
  { name: '苏诚1', phone: '13082552952', time: '2026-10-28 06:00', reason: '测试' },
  { name: '左', phone: '13905293918', time: '2026-10-27 06:00', reason: '找高老师' },
  { name: '苏诚', phone: '13082552952', time: '2026-10-27 06:02', reason: '测试' },
];

/** 用户管理演示行 */
DY.USER_DEMO_ROWS = [
  { name: '潘国良', dept: '校长室、化学', username: '10001' },
  { name: '顾伟山', dept: '副校长室、物理', username: '10002' },
  { name: '陈秀娟', dept: '办公室、语文', username: '10003' },
  { name: '苏诚', dept: '教务处、数学', username: '10004' },
];

/** 线性图标（白描于色底圆上） */
DY.ICONS = {
  leave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 14v3M10.5 15.5h3"/></svg>',
  supply: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-4 9 4v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9z"/><path d="M3 9l9 4 9-4M12 13v7"/></svg>',
  venue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3M13 15h3M8 18h8"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="9" rx="2"/><path d="M7 17h10v4H7z"/><circle cx="17" cy="12.5" r=".8" fill="currentColor" stroke="none"/></svg>',
  docflow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/><path d="M9 9.5l1.5 1.5L13 8"/></svg>',
  dorm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6M9 10h.01M15 10h.01"/></svg>',
  repair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>',
  audit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M8 13l2.5 2.5L16 10"/></svg>',
  classrank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M7 6H4.5a2 2 0 000 4H7M17 6h2.5a2 2 0 010 4H17"/></svg>',
  meal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16a8 8 0 01-16 0z"/><path d="M8 7c.5 1.5 1.6 2.5 4 2.5S15.5 8.5 16 7"/><path d="M12 4v3"/><path d="M18 4l2 3"/></svg>',
  meeting: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M8 14v-4M12 14V8M16 14v-2"/></svg>',
  purchase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h8.4a2 2 0 001.9-1.4L22 8H7"/></svg>',
  av: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/><circle cx="9" cy="12" r="2"/></svg>',
  website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>',
  contacts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18"/><circle cx="14.2" cy="9" r="1.5"/><path d="M12.2 14.2c.4-1.2 1.1-1.8 2-1.8s1.6.6 2 1.8"/></svg>',
  notice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 001 1h2l6 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M16 8.5a5 5 0 010 7"/><path d="M18.5 6a8 8 0 010 12"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h5"/></svg>',
  leaveOk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11l2 2 4-4"/></svg>',
  venueStat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-4 9 4v10H3z"/><path d="M3 9l9 4 9-4"/><path d="M9 14v4M12 13v5M15 14.5V18"/></svg>',
  inspect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M8 11h6M11 8v6"/></svg>',
  logistics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h13v10H3z"/><path d="M16 10h4l2 3v4h-6"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/></svg>',
  suggest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12H8l-4 4V4z"/><path d="M8 9h8M8 12h5"/></svg>',
  student: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 5-10 5L2 8l10-5z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/></svg>',
  idcard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.2"/><path d="M14 10h5M14 14h4"/><path d="M5 17c.6-1.4 2-2.2 4-2.2s3.4.8 4 2.2"/></svg>',
  visit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-7 9 7v10a2 2 0 01-2 2h-4v-6H9v6H5a2 2 0 01-2-2V10z"/></svg>',
  findTeacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.2"/><path d="M4.5 19c.8-3.5 3-5.2 5.5-5.2S14.7 15.5 15.5 19"/><circle cx="17.5" cy="16.5" r="3.2"/><path d="M19.8 18.8L22 21"/></svg>',
  timetable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11M15 9v11"/></svg>',
  score: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h.01M12 11.5c1.2 0 2 .7 2 1.7s-.8 1.5-2 1.8-2 .8-2 1.8.8 1.7 2 1.7h.5M12 11.5V10M12 18.5V17"/></svg>',
  eval: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2l2.2 4.6 5 .7-3.6 3.5.9 5.1L12 14.7 7.5 17.1l.9-5.1L4.8 8.5l5-.7L12 3.2z"/></svg>',
  sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 9h8M8 13h5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  teacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  org: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="18" width="6" height="4" rx="1"/><rect x="16" y="18" width="6" height="4" rx="1"/><path d="M12 6v4M5 18v-4h14v4M12 10h0"/></svg>',
  dict: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
  invite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8l9 6 9-6"/></svg>',
  hardware: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  face: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.2-3.2 3.6-4.8 7-4.8s5.8 1.6 7 4.8"/><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/></svg>',
  log: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 11l4 4 4-4"/><path d="M4 19h16"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h7M9 15h4"/></svg>',
  word: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M7.5 12l1.4 5 1.6-4 1.6 4 1.4-5"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/></svg>',
};

/** 常用入口分类标签（按教职工使用意图划分，避免“其他”兜底黑洞） */
DY.SHORTCUT_CATEGORIES = [
  { key: 'all', label: '全部', desc: '展示全部高频常用入口，点击上方标签可按业务意图快速筛选' },
  { key: 'apply', label: '申请预约', desc: '教职工主动发起的请假、会场预约、物品领用、印刷与送餐申请' },
  { key: 'approve', label: '审批处理', desc: '需要审核、签批、流转与工单处置的待办办理类入口' },
  { key: 'daily', label: '日常管理', desc: '文明班级评比、宿舍检查、会议组织等校内高频日常事务' },
  { key: 'platform', label: '平台入口', desc: '直达大数据驾驶舱、电教管理与网站管理等专题系统' },
];

/** PC 常用入口（对齐现网首页宫格，并挂载分类标签） */
DY.PC_SHORTCUTS = [
  { title: '大数据驾驶舱', icon: 'board', color: '#0d9488', category: 'platform', href: 'kanban/index.html' },
  { title: '请假', icon: 'leave', color: '#3b82f6', category: 'apply' },
  { title: '电教物品领用', icon: 'supply', color: '#0ea5e9', category: 'apply' },
  { title: '会场预约', icon: 'venue', color: '#8b5cf6', category: 'apply' },
  { title: '印刷申请', icon: 'print', color: '#ec4899', category: 'apply' },
  { title: '公文流转', icon: 'docflow', color: '#6366f1', category: 'approve' },
  { title: '宿舍检查', icon: 'dorm', color: '#14b8a6', category: 'daily' },
  { title: '电教报修处理', icon: 'repair', color: '#f59e0b', category: 'approve' },
  { title: '资源审核', icon: 'audit', color: '#10b981', category: 'approve' },
  { title: '文明班级评比', icon: 'classrank', color: '#ef4444', category: 'daily' },
  { title: '校园送餐', icon: 'meal', color: '#f97316', category: 'apply' },
  { title: '会议管理', icon: 'meeting', color: '#64748b', category: 'daily' },
  { title: '申购审批', icon: 'purchase', color: '#2563eb', category: 'approve' },
  { title: '电教管理', icon: 'av', color: '#7c3aed', category: 'platform' },
  { title: '网站管理', icon: 'website', color: '#0891b2', category: 'platform' },
];

/** 操作手册：权限角色筛选项 */
DY.MANUAL_ROLES = [
  { key: 'all', label: '全部权限' },
  { key: 'teacher', label: '普通教师' },
  { key: 'headteacher', label: '班主任' },
  { key: 'approver', label: '部门审批人' },
  { key: 'admin', label: '学校管理员' },
  { key: 'parent', label: '家长端' },
];

/** 操作手册：左侧栏目导航 */
DY.MANUAL_MODULES = [
  { key: 'all', label: '全部操作手册', icon: 'book' },
  { key: 'quickstart', label: '快速入门', icon: 'apps' },
  { key: 'family', label: '家校互动', icon: 'notice' },
  { key: 'office', label: '校园办公', icon: 'venue' },
  { key: 'av', label: '电教管理', icon: 'av' },
  { key: 'logistics', label: '后勤管理', icon: 'logistics' },
  { key: 'evaluation', label: '学生评价', icon: 'eval' },
  { key: 'student', label: '学生管理', icon: 'student' },
  { key: 'safety', label: '安全管理', icon: 'visit' },
  { key: 'data', label: '数据平台', icon: 'org' },
  { key: 'system', label: '系统管理', icon: 'settings' },
];

/** 操作手册数据清单（以 Word 文档为主，配套操作视频） */
DY.MANUALS = [
  {
    id: 'm-01',
    title: '丹中智慧校园工作台快速上手指南（通用版）',
    module: 'quickstart',
    roles: ['teacher', 'headteacher', 'approver', 'admin'],
    format: 'word',
    fileName: '丹中智慧校园工作台快速上手指南_v2.3.docx',
    size: '2.8 MB',
    pages: '16 页',
    version: 'v2.3',
    updatedAt: '2026-10-25',
    summary: '涵盖账号首次登录、首页工作台布局、常用入口分类筛选、待办消息提醒及移动端扫码绑定。',
    outline: [
      '一、平台登录与密码修改说明',
      '二、首页工作台与常用入口分类使用',
      '三、待办事项与通知公告查看方式',
      '四、微信端（老师端/家长端）绑定流程',
    ],
    steps: [
      '使用学校统一工号或手机号登录智慧校园 PC 端，首次登录建议在右上角个人中心修改初始密码。',
      '在首页「常用入口」可通过顶部分类标签（申请预约 / 审批处理 / 日常管理 / 平台入口）快速定位高频应用。',
      '左侧「待办事项」会自动汇总您当前需要审批的公文、场馆预约与报修工单，点击即可进入办理。',
    ],
  },
  {
    id: 'm-02',
    title: '3 分钟了解智慧校园首页与常用功能演示',
    module: 'quickstart',
    roles: ['teacher', 'headteacher'],
    format: 'video',
    fileName: '智慧校园首页常用功能操作演示.mp4',
    size: '38.5 MB',
    duration: '03:42',
    version: 'v1.2',
    updatedAt: '2026-10-22',
    summary: '通过录屏演示快速介绍 PC 端顶栏导航、常用入口分类检索以及手机端同步消息提醒。',
    chapters: [
      { time: '00:00', title: '登录与工作台概览' },
      { time: '01:05', title: '常用入口分类筛选技巧' },
      { time: '02:18', title: '查看待办与今日课表' },
      { time: '03:00', title: '常见问题解答' },
    ],
    relatedWord: '丹中智慧校园工作台快速上手指南_v2.3.docx',
  },
  {
    id: 'm-03',
    title: '通知公告发布、阅读率统计与归档操作手册',
    module: 'family',
    roles: ['teacher', 'headteacher', 'admin'],
    format: 'word',
    fileName: '家校互动_通知公告操作手册_v2.1.docx',
    size: '3.4 MB',
    pages: '22 页',
    version: 'v2.1',
    updatedAt: '2026-10-26',
    summary: '详细说明发通知、班级通知定向推送、未读人员一键提醒、家长阅读率统计导出及历史归档。',
    outline: [
      '一、通知发送权限范围说明（普通教师 / 班主任 / 管理员）',
      '二、新建通知、上传附件与定时发送',
      '三、查看教师/家长阅读率及未读催办',
      '四、学期末通知数据归档与导出',
    ],
    steps: [
      '进入「家校互动 → 通知公告 → 发通知」，按权限选择接收范围（全校、部门或所带班级）。',
      '支持上传 Word/PDF/图片附件，开启「需要回执」后可实时统计已读与未读名单。',
      '在「阅读率统计」与「家长阅读率统计」中，可一键导出未读明细或发送二次提醒。',
    ],
  },
  {
    id: 'm-04',
    title: '家长端使用指南：请假提交、食谱订餐与通知查阅',
    module: 'family',
    roles: ['parent', 'headteacher'],
    format: 'word',
    fileName: '家长移动端使用操作手册_v1.8.docx',
    size: '2.1 MB',
    pages: '12 页',
    version: 'v1.8',
    updatedAt: '2026-10-18',
    summary: '面向学生家长的图文版操作手册，便于班主任直接转发至班级群指导家长完成绑定与日常操作。',
    outline: [
      '一、微信扫码绑定学生信息',
      '二、在线提交学生病假/事假申请',
      '三、每周食谱查看与校园送餐预约',
      '四、成绩查询与家校建议箱使用',
    ],
    steps: [
      '家长关注学校微校+ 服务号并绑定学生姓名与学籍号后，即可进入家长移动端首页。',
      '如需请假，点击「请假」填写请假时段、事由及是否离校，提交后自动推送给班主任审批。',
    ],
  },
  {
    id: 'm-05',
    title: '场馆预约与资源审核全流程操作手册',
    module: 'office',
    roles: ['teacher', 'approver', 'admin'],
    format: 'word',
    fileName: '校园办公_场馆预约与资源审核手册_v2.4.docx',
    size: '3.1 MB',
    pages: '19 页',
    version: 'v2.4',
    updatedAt: '2026-10-27',
    summary: '说明 102/103 报告厅、公开课教室、会议室等场地的预约冲突校验、审批流转及使用率统计。',
    outline: [
      '一、普通教师如何查询当日空余场馆并提交预约',
      '二、预约变更与取消规则说明',
      '三、部门审批人「资源审核」操作步骤',
      '四、管理员配置场地开放时段与审批人',
    ],
    steps: [
      '进入「校园办公 → 场馆预约 → 当日预约」，选择日期查看各报告厅与会议室占用情况。',
      '点击「预约」填写活动主题、使用时段及设备需求（音响/投影），系统自动校验时间冲突。',
      '具有审批权限的负责人在「资源审核」中查看申请详情，点击「通过」或填写驳回理由。',
    ],
  },
  {
    id: 'm-06',
    title: '公文流转、印制管理与校园巡查操作手册',
    module: 'office',
    roles: ['teacher', 'approver', 'admin'],
    format: 'word',
    fileName: '校园办公_公文流转与印制管理手册_v2.0.docx',
    size: '4.2 MB',
    pages: '26 页',
    version: 'v2.0',
    updatedAt: '2026-10-20',
    summary: '涵盖收发文拟稿、领导签批、部门传阅、试卷/资料印刷申请审批及综合检查巡查记录填报。',
    outline: [
      '一、公文拟稿、正文套红与流转节点设置',
      '二、领导批示、转办与归档查询',
      '三、印刷申请提交及教务/部门审核',
      '四、校园巡查上报与综合检查统计导出',
    ],
    steps: [
      '在「公文流转」点击新建，上传公文正文或附件并指定会签与签发领导。',
      '印制管理支持按年级、科目填写印数与交稿时间，审批通过后自动流转至文印室排单。',
    ],
  },
  {
    id: 'm-07',
    title: '场馆预约与公文审批实操演示视频',
    module: 'office',
    roles: ['teacher', 'approver'],
    format: 'video',
    fileName: '校园办公_场馆预约与公文审批演示.mp4',
    size: '54.2 MB',
    duration: '05:18',
    version: 'v1.5',
    updatedAt: '2026-10-24',
    summary: '分角色演示教师发起场馆预约与印刷申请、审批人在 PC 端与微信端同步审核的完整过程。',
    chapters: [
      { time: '00:00', title: '查看场馆空闲与提交预约' },
      { time: '01:50', title: '审批人审核与冲突提示' },
      { time: '03:12', title: '公文流转签批与转办' },
      { time: '04:30', title: '预约统计数据导出' },
    ],
    relatedWord: '校园办公_场馆预约与资源审核手册_v2.4.docx',
  },
  {
    id: 'm-08',
    title: '电教管理操作手册：短信额度、物品领用与报修处理',
    module: 'av',
    roles: ['teacher', 'approver', 'admin'],
    format: 'word',
    fileName: '电教管理_物品领用与报修处理手册_v1.9.docx',
    size: '2.9 MB',
    pages: '18 页',
    version: 'v1.9',
    updatedAt: '2026-10-21',
    summary: '覆盖多媒体设备故障报修、电教耗材领用审批、短信额度监控及宿舍检查数据联动。',
    outline: [
      '一、教师发起电教设备报修与进度跟踪',
      '二、电教管理员派单、维修登记与结单',
      '三、电教物品领用申请与库存核销',
      '四、短信发送额度查询与月度统计报表',
    ],
    steps: [
      '教师发现教室希沃白板、音响或网络异常时，可通过「电教报修」扫码或选楼栋快速提交故障描述。',
      '电教管理员在「报修管理」接收工单并指派维护人员，处理完成后上传修复结果闭环。',
    ],
  },
  {
    id: 'm-09',
    title: '后勤管理操作手册：小额资产台账与后勤报修流程',
    module: 'logistics',
    roles: ['teacher', 'approver', 'admin'],
    format: 'word',
    fileName: '后勤管理_小额资产与报修操作手册_v1.6.docx',
    size: '2.6 MB',
    pages: '15 页',
    version: 'v1.6',
    updatedAt: '2026-10-19',
    summary: '规范校园水电家具报修、申购审批流程以及小额资产入库、领用、盘点与报废台账管理。',
    outline: [
      '一、小额资产登记、编码打印与科室分配',
      '二、资产领用、调拨与年度盘点流程',
      '三、后勤报修提交与维修工单派发',
      '四、申购审批流转与采购台账导出',
    ],
    steps: [
      '进入「后勤管理 → 小额资产管理」，支持按资产分类批量导入或单条新增，自动生成资产编号。',
      '报修工单按故障类型（水电/木工/空调/土建）自动分派至对应维修班组。',
    ],
  },
  {
    id: 'm-10',
    title: '文明班级评比打分与日期/时段统计操作手册',
    module: 'evaluation',
    roles: ['teacher', 'headteacher', 'admin'],
    format: 'word',
    fileName: '学生评价_文明班级评比操作手册_v2.2.docx',
    size: '2.5 MB',
    pages: '14 页',
    version: 'v2.2',
    updatedAt: '2026-10-26',
    summary: '说明值周教师日常扣分/加分录入、一键满分快捷操作、年级排名公示及周/月时段汇总。',
    outline: [
      '一、评价指标体系与分值权重说明',
      '二、日期统计页面「一键满分」与单项扣分录入',
      '三、班主任查看本班扣分明细与申诉复核',
      '四、按周/月时段统计排名并生成流动红旗名单',
    ],
    steps: [
      '进入「学生评价 → 班级评价统计 → 日期统计」，选择当天日期后可先点击「一键满分」再针对个别扣分项微调。',
      '系统实时同步至首页「文明班级评比」排行榜，班主任可按年级筛选查看本班总分与排名。',
    ],
  },
  {
    id: 'm-11',
    title: '文明班级评比一键满分与排名统计视频教程',
    module: 'evaluation',
    roles: ['teacher', 'headteacher'],
    format: 'video',
    fileName: '学生评价_文明班级评比操作演示.mp4',
    size: '29.6 MB',
    duration: '02:55',
    version: 'v1.0',
    updatedAt: '2026-10-23',
    summary: '演示德育处与值周老师如何在 2 分钟内完成全年级卫生、纪律评比录入及报表导出。',
    chapters: [
      { time: '00:00', title: '日期选择与一键满分' },
      { time: '00:52', title: '录入扣分原因与现场照片' },
      { time: '01:55', title: '时段排名汇总与导出' },
    ],
    relatedWord: '学生评价_文明班级评比操作手册_v2.2.docx',
  },
  {
    id: 'm-12',
    title: '学生请假审批、统计报表与接离看板使用手册',
    module: 'student',
    roles: ['headteacher', 'approver', 'admin'],
    format: 'word',
    fileName: '学生管理_请假审批与接离看板手册_v2.0.docx',
    size: '3.0 MB',
    pages: '17 页',
    version: 'v2.0',
    updatedAt: '2026-10-25',
    summary: '覆盖班主任审批学生请假、门卫核验离校放行条、住校生请假统计及大屏接离看板使用。',
    outline: [
      '一、班主任审批学生请假（含住校生多级审批规则）',
      '二、学生请假统计筛选（日期/状态/体温/住校标识）',
      '三、学生请假接离看板与门卫核验联动',
      '四、异常离校预警与月度考勤导出',
    ],
    steps: [
      '班主任收到家长提交的请假申请后，可在手机端或 PC 端核对事由并审批，住校生超 1 天自动流转级部审批。',
      '审批通过后，学生姓名与放行时段实时上墙至「学生请假接离看板」，方便门卫核验放行。',
    ],
  },
  {
    id: 'm-13',
    title: '访客预约审核、门禁设置与入校统计操作手册',
    module: 'safety',
    roles: ['teacher', 'approver', 'admin'],
    format: 'word',
    fileName: '安全管理_访客预约与统计手册_v1.7.docx',
    size: '2.2 MB',
    pages: '13 页',
    version: 'v1.7',
    updatedAt: '2026-10-17',
    summary: '说明校外访客预约登记、被访教师确认放行、门岗核销入校及来访台账导出规范。',
    outline: [
      '一、访客扫码填报与被访教师确认流程',
      '二、预约设置：开放时段、黑名单与免审配置',
      '三、来访状态筛选、台账导出与数据看板',
    ],
    steps: [
      '被访教师在收到访客预约提醒后确认来访事由与时段，审核通过后系统下发入校通行码。',
      '安保管理员可在「安全管理 → 访客预约统计」按日期区间筛选来访状态并一键导出台账。',
    ],
  },
  {
    id: 'm-14',
    title: '数据平台基础数据维护手册（组织/学籍/分班/学期）',
    module: 'data',
    roles: ['admin'],
    format: 'word',
    fileName: '数据平台_基础数据维护操作手册_v3.0.docx',
    size: '5.6 MB',
    pages: '38 页',
    version: 'v3.0',
    updatedAt: '2026-10-28',
    summary: '面向校级信息中心与教务管理员，详述学期切换、新生分班、学籍导入、部门岗位与场地公章维护。',
    outline: [
      '一、新学年/学期初始化与年级自动升级',
      '二、部门管理、岗位管理与教职工信息同步',
      '三、年级班级、学籍管理与批量分班导入模板',
      '四、课程体系、学科管理及场地/公章基础库维护',
    ],
    steps: [
      '每学期初先在「数据平台 → 学期管理」启用新学期并核对起止周次。',
      '使用标准 Excel 模板在「学籍管理」与「分班管理」批量导入新生数据，系统自动校验学籍号唯一性。',
    ],
  },
  {
    id: 'm-15',
    title: '系统管理与角色权限配置操作手册（管理员专用）',
    module: 'system',
    roles: ['admin'],
    format: 'word',
    fileName: '系统管理_角色权限与设备配置手册_v2.5.docx',
    size: '4.8 MB',
    pages: '32 页',
    version: 'v2.5',
    updatedAt: '2026-10-28',
    summary: '系统管理员必备文档，涵盖用户部门调整、教师任教设置、部门主任与上下级关系、角色权限分配及硬件人脸库管理。',
    outline: [
      '一、用户管理：部门树维护、人员移动与批量同步',
      '二、教师任教设置、部门主任与审批上下级配置',
      '三、应用管理与角色功能权限/数据权限授权',
      '四、硬件设备、人脸库管理、操作日志与数据导出',
    ],
    steps: [
      '进入「系统管理 → 用户管理」，左侧按部门树定位人员，勾选后可批量「移动到」新部门或同步账号。',
      '审批流依赖「部门主任」与「上下级管理」配置，人员岗位变动时请同步维护对应审批关系。',
    ],
  },
  {
    id: 'm-16',
    title: '管理员角色权限分配与新学期初始化视频教程',
    module: 'system',
    roles: ['admin'],
    format: 'video',
    fileName: '系统管理_角色权限配置与学期初始化演示.mp4',
    size: '68.4 MB',
    duration: '07:12',
    version: 'v1.4',
    updatedAt: '2026-10-27',
    summary: '完整演示如何新建角色、按栏目勾选菜单权限、绑定审批人并验证教师账号实际可见范围。',
    chapters: [
      { time: '00:00', title: '部门树与用户同步' },
      { time: '02:05', title: '配置部门主任与审批上下级' },
      { time: '04:10', title: '应用管理与角色权限勾选' },
      { time: '05:50', title: '切换测试账号验证权限生效' },
    ],
    relatedWord: '系统管理_角色权限与设备配置手册_v2.5.docx',
  },
];

/** 老师移动端分类宫格（对齐现网截图） */
DY.TEACHER_GROUPS = [
  {
    title: '校内协作',
    color: '#1677ff',
    apps: [
      { title: '通讯录', icon: 'contacts', color: '#22c55e' },
      { title: '通知公告', icon: 'notice', color: '#f97316' },
      { title: '场馆预约', icon: 'venue', color: '#3b82f6' },
      { title: '食谱订餐', icon: 'menu', color: '#f59e0b' },
      { title: '请假', icon: 'leave', color: '#3b82f6' },
      { title: '老师请假处理', icon: 'leaveOk', color: '#22c55e' },
      { title: '宿舍检查', icon: 'dorm', color: '#3b82f6' },
      { title: '场馆预约统计', icon: 'venueStat', color: '#22c55e' },
      { title: '综合检查', icon: 'inspect', color: '#f97316' },
      { title: '公文流转', icon: 'docflow', color: '#3b82f6' },
      { title: '电教管理', icon: 'av', color: '#3b82f6' },
      { title: '后勤管理', icon: 'logistics', color: '#22c55e' },
      { title: '教师发展', icon: 'teacher', color: '#1a7f93' },
    ],
  },
  {
    title: '家校互动',
    color: '#e06b58',
    apps: [
      { title: '建议箱', icon: 'suggest', color: '#f97316' },
      { title: '学生管理', icon: 'student', color: '#3b82f6' },
      { title: '证照管理', icon: 'idcard', color: '#3b82f6' },
      { title: '访客预约', icon: 'visit', color: '#3b82f6' },
    ],
  },
];

/** 家长移动端分类宫格【待确认】入口清单 */
DY.PARENT_GROUPS = [
  {
    title: '生活服务',
    color: '#d97706',
    apps: [
      { title: '请假', icon: 'leave', color: '#3b82f6' },
      { title: '食谱订餐', icon: 'menu', color: '#f59e0b' },
      { title: '校园送餐', icon: 'meal', color: '#f97316' },
      { title: '证照管理', icon: 'idcard', color: '#3b82f6' },
    ],
  },
  {
    title: '家校互动',
    color: '#2f8f4e',
    apps: [
      { title: '通知公告', icon: 'notice', color: '#f97316' },
      { title: '建议箱', icon: 'suggest', color: '#f97316' },
      { title: '访客预约', icon: 'visit', color: '#3b82f6' },
      { title: '找老师', icon: 'findTeacher', color: '#22c55e' },
    ],
  },
  {
    title: '学业成长',
    color: '#1677ff',
    apps: [
      { title: '课程表', icon: 'timetable', color: '#3b82f6' },
      { title: '成绩查询', icon: 'score', color: '#8b5cf6' },
      { title: '学生评价', icon: 'eval', color: '#ef4444' },
      { title: '文明班级', icon: 'classrank', color: '#e11d48' },
    ],
  },
];

DY.escape = function (str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

/** 色底圆 + 白色线性图标；icon 为 DY.ICONS 键名 */
DY.iconDisc = function (iconOrTitle, color) {
  const svg = DY.ICONS[iconOrTitle] || DY.ICONS.leave;
  return `<span class="dy-ico" style="--c:${DY.escape(color || '#1677ff')}" aria-hidden="true">${svg}</span>`;
};
