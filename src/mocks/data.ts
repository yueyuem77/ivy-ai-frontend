// =============================================
// Ivy.ai Mock Data — 全部 Mock 数据集中管理
// =============================================

// ---------- Users ----------
export interface User {
  id: number
  username: string
  name: string
  email: string
  role: 'student' | 'teacher' | 'admin'
  avatar: string
}

export interface StudentProfile extends User {
  major: string
  enrollmentYear: number
  cumulativeGpa: number
  semesterGpa: number
  completedCredits: number
  requiredCredits: number
}

export interface TeacherProfile extends User {
  department: string
  courseIds: number[]
}

export const mockUsers: Record<string, { password: string; profile: StudentProfile | TeacherProfile | User }> = {
  alex_chen: {
    password: 'ivy2026',
    profile: {
      id: 1,
      username: 'alex_chen',
      name: '陈明',
      email: 'alex.chen@university.edu',
      role: 'student',
      avatar: '👨‍🎓',
      major: 'Computer Science',
      enrollmentYear: 2023,
      cumulativeGpa: 3.52,
      semesterGpa: 3.45,
      completedCredits: 78,
      requiredCredits: 120,
    } as StudentProfile,
  },
  prof_kim: {
    password: 'ivy2026',
    profile: {
      id: 2,
      username: 'prof_kim',
      name: 'Prof. Kim',
      email: 'kim@university.edu',
      role: 'teacher',
      avatar: '👩‍🏫',
      department: 'Computer Science',
      courseIds: [1, 2],
    } as TeacherProfile,
  },
  admin_li: {
    password: 'ivy2026',
    profile: {
      id: 3,
      username: 'admin_li',
      name: '李明',
      email: 'admin.li@university.edu',
      role: 'admin',
      avatar: '🛡️',
    },
  },
}

// ---------- Courses ----------
export interface Course {
  id: number
  code: string
  name: string
  semester: string
  instructorName: string
  credits: number
  gradeLetter: string
  gradePercent: number
  classRankPercentile: number
}

export const mockCourses: Course[] = [
  { id: 1, code: 'CS401', name: 'Machine Learning', semester: '2026-Spring', instructorName: 'Prof. Kim', credits: 3, gradeLetter: 'B+', gradePercent: 87.5, classRankPercentile: 25 },
  { id: 2, code: 'MATH301', name: 'Linear Algebra', semester: '2026-Spring', instructorName: 'Prof. Zhang', credits: 3, gradeLetter: 'A-', gradePercent: 91.2, classRankPercentile: 15 },
  { id: 3, code: 'ENG201', name: 'Academic Writing', semester: '2026-Spring', instructorName: 'Prof. Johnson', credits: 3, gradeLetter: 'B', gradePercent: 83.0, classRankPercentile: 40 },
  { id: 4, code: 'PHYS202', name: 'Intro to Physics', semester: '2026-Spring', instructorName: 'Prof. Lee', credits: 4, gradeLetter: 'A', gradePercent: 94.5, classRankPercentile: 10 },
  { id: 5, code: 'HIST101', name: 'World History', semester: '2026-Spring', instructorName: 'Prof. Davis', credits: 3, gradeLetter: 'B+', gradePercent: 88.1, classRankPercentile: 30 },
]

// ---------- GPA History ----------
export const mockGpaHistory = [
  { semester: '2023秋', gpa: 3.20 },
  { semester: '2024春', gpa: 3.35 },
  { semester: '2024秋', gpa: 3.48 },
  { semester: '2025春', gpa: 3.55 },
  { semester: '2025秋', gpa: 3.52 },
  { semester: '2026春', gpa: 3.45 },
]

// ---------- Assignments ----------
export interface Assignment {
  id: number
  courseId: number
  title: string
  type: 'essay' | 'short_answer' | 'case_study'
  studentScore: number
  classAverage: number
  maxScore: number
  date: string
}

export const mockAssignments: Assignment[] = [
  { id: 1, courseId: 1, title: 'Essay 1', type: 'essay', studentScore: 82, classAverage: 78, maxScore: 100, date: '2/15' },
  { id: 2, courseId: 1, title: 'Midterm', type: 'short_answer', studentScore: 85, classAverage: 80, maxScore: 100, date: '3/10' },
  { id: 3, courseId: 1, title: 'Essay 2', type: 'essay', studentScore: 78, classAverage: 79, maxScore: 100, date: '3/28' },
  { id: 4, courseId: 1, title: 'Quiz 3', type: 'short_answer', studentScore: 90, classAverage: 85, maxScore: 100, date: '4/5' },
  { id: 5, courseId: 1, title: 'Essay 3', type: 'essay', studentScore: 88, classAverage: 82, maxScore: 100, date: '4/10' },
]

// ---------- Rubric Dimensions ----------
export interface RubricDimension {
  name: string
  aiScore: number
  maxScore: number
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  aiFeedback: string
  evidenceAnchor: { start: number; end: number }
  scoreRange?: [number, number]
  teacherScore: number | null
  teacherFeedback: string | null
  status: 'pending' | 'accepted' | 'modified' | 'disputed'
}

export const mockDimensions: RubricDimension[] = [
  {
    name: 'Structure',
    aiScore: 90,
    maxScore: 100,
    confidence: 'HIGH',
    aiFeedback: '段落过渡流畅，逻辑链完整，引言与结论呼应紧密。',
    evidenceAnchor: { start: 0, end: 50 },
    teacherScore: null,
    teacherFeedback: null,
    status: 'pending',
  },
  {
    name: 'Language',
    aiScore: 95,
    maxScore: 100,
    confidence: 'HIGH',
    aiFeedback: '语法和用词准确，学术语域把握良好，句式变化丰富。',
    evidenceAnchor: { start: 0, end: 800 },
    teacherScore: null,
    teacherFeedback: null,
    status: 'pending',
  },
  {
    name: 'Thesis',
    aiScore: 78,
    maxScore: 100,
    confidence: 'MEDIUM',
    aiFeedback: '论点表述清晰，但缺乏对反面论证的回应，深度有待加强。',
    evidenceAnchor: { start: 0, end: 120 },
    scoreRange: [75, 82],
    teacherScore: null,
    teacherFeedback: null,
    status: 'pending',
  },
  {
    name: 'Evidence',
    aiScore: 72,
    maxScore: 100,
    confidence: 'LOW',
    aiFeedback: '第2段 Smith(2019) 引用未解释与论点的关联；第4段数据来源未标注。',
    evidenceAnchor: { start: 200, end: 350 },
    scoreRange: [65, 78],
    teacherScore: null,
    teacherFeedback: null,
    status: 'pending',
  },
]

// ---------- Teacher Grading Queue ----------
export interface GradingItem {
  id: number
  studentName: string
  submittedAt: string
  gradingStatus: 'pending' | 'ai_graded' | 'teacher_reviewed'
  confidence: 'HIGH' | 'MEDIUM' | 'LOW' | null
  finalScore: number | null
}

export const mockGradingQueue: GradingItem[] = [
  { id: 1, studentName: '陈明', submittedAt: '4/10 14:30', gradingStatus: 'teacher_reviewed', confidence: 'HIGH', finalScore: 88 },
  { id: 2, studentName: '王丽', submittedAt: '4/10 15:45', gradingStatus: 'ai_graded', confidence: 'MEDIUM', finalScore: null },
  { id: 3, studentName: '张伟', submittedAt: '4/10 23:58', gradingStatus: 'ai_graded', confidence: 'LOW', finalScore: null },
  { id: 4, studentName: '刘洋', submittedAt: '4/11 00:12', gradingStatus: 'pending', confidence: null, finalScore: null },
  { id: 5, studentName: '赵静', submittedAt: '4/10 12:00', gradingStatus: 'teacher_reviewed', confidence: 'HIGH', finalScore: 92 },
  { id: 6, studentName: '孙燕', submittedAt: '4/10 16:20', gradingStatus: 'ai_graded', confidence: 'HIGH', finalScore: null },
  { id: 7, studentName: '周杰', submittedAt: '4/10 18:05', gradingStatus: 'ai_graded', confidence: 'MEDIUM', finalScore: null },
]

// ---------- Teacher Dashboard Stats ----------
export const mockTeacherStats = {
  classAverage: 82.3,
  passRate: 94,
  submissionRate: 88,
  aiUsageRate: 72,
  gradeDistribution: { A: 5, 'A-': 8, 'B+': 12, B: 10, 'C+': 3, C: 2, F: 1 },
  trendData: [
    { assignment: 'Essay 1', average: 78, median: 79 },
    { assignment: 'Midterm', average: 80, median: 81 },
    { assignment: 'Essay 2', average: 79, median: 80 },
    { assignment: 'Quiz 3', average: 85, median: 86 },
    { assignment: 'Essay 3', average: 82, median: 83 },
  ],
  riskStudents: [
    { name: '张伟', grade: 'D+', reason: '连续3次作业下降', level: 'high' as const },
    { name: '李明', grade: 'C', reason: '缺交 Essay2 + Quiz3', level: 'medium' as const },
  ],
  dimensionAverages: { Thesis: 78, Evidence: 72, Structure: 85, Language: 88 },
  aiEfficiency: {
    acceptRate: 73,
    avgModification: 4.2,
    reviewTime: 8,
    rmse: 4.8,
  },
}

// ---------- Knowledge Base ----------
export interface KBDocument {
  id: number
  fileName: string
  fileType: 'pdf' | 'docx' | 'pptx' | 'txt'
  category: 'syllabus' | 'policy' | 'rubric' | 'faq'
  targetKb: string
  uploadTime: string
  parseStatus: 'pending' | 'parsing' | 'indexed' | 'failed'
  chunkCount: number | null
  chunks?: { id: number; content: string; tokenCount: number }[]
}

export const mockDocuments: KBDocument[] = [
  {
    id: 1, fileName: 'CS401_Syllabus_2026Spring.pdf', fileType: 'pdf', category: 'syllabus',
    targetKb: '课程大纲库', uploadTime: '4/1', parseStatus: 'indexed', chunkCount: 12,
    chunks: [
      { id: 1, content: 'CS401 Machine Learning 课程概述：本课程涵盖监督学习、非监督学习、深度学习基础...', tokenCount: 256 },
      { id: 2, content: '评分规则：作业40% + 期中考试20% + 期末考试40%。迟交作业每天扣5分...', tokenCount: 198 },
      { id: 3, content: 'Office Hours：周二 14:00-16:00，周四 10:00-12:00，地点 Science Hall 301...', tokenCount: 142 },
    ],
  },
  {
    id: 2, fileName: 'University_Graduation_Policy.docx', fileType: 'docx', category: 'policy',
    targetKb: '政策库', uploadTime: '3/15', parseStatus: 'indexed', chunkCount: 28,
  },
  {
    id: 3, fileName: 'CS401_Essay3_Rubric.pdf', fileType: 'pdf', category: 'rubric',
    targetKb: 'Rubric 库', uploadTime: '4/10', parseStatus: 'parsing', chunkCount: null,
  },
  {
    id: 4, fileName: 'MATH301_Syllabus.pdf', fileType: 'pdf', category: 'syllabus',
    targetKb: '课程大纲库', uploadTime: '4/8', parseStatus: 'failed', chunkCount: null,
  },
]

export interface QAPair {
  id: number
  question: string
  answer: string
  category: string
  sourceDoc: string | null
  updatedAt: string
}

export const mockQAPairs: QAPair[] = [
  { id: 1, question: 'CS401的期末考试占总分多少？', answer: '期末考试占总成绩的40%，形式为闭卷笔试，范围覆盖第1-12周所有课程内容。', category: '课程', sourceDoc: 'CS401 Syllabus', updatedAt: '4/5' },
  { id: 2, question: '毕业最低GPA要求是多少？', answer: '本科毕业要求累计GPA不低于2.0，部分专业（如工程、商科）要求不低于2.5。', category: '政策', sourceDoc: '毕业政策文件', updatedAt: '3/20' },
  { id: 3, question: '如何申请延期提交作业？', answer: '需在截止日期前至少24小时联系教授，并提供合理理由。教授有权决定是否批准延期。', category: '政策', sourceDoc: '学术政策手册', updatedAt: '3/18' },
]

// ---------- Chat Messages ----------
export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  sources?: { title: string; type: string }[]
  createdAt: string
}

export interface ChatSession {
  id: number
  title: string
  createdAt: string
  messages: ChatMessage[]
}

export const mockChatSessions: ChatSession[] = [
  {
    id: 1,
    title: 'CS401 期末考试咨询',
    createdAt: '4/12 14:30',
    messages: [
      { id: 1, role: 'user', content: 'CS401 的 Final 占多少分？', createdAt: '14:30' },
      {
        id: 2, role: 'assistant', createdAt: '14:30',
        content: '根据课程大纲，Final Exam 占总成绩的 **40%**。\n\n考试形式为闭卷笔试，范围覆盖第1-12周所有课程内容。\n\n> 💡 建议提前2周开始复习，重点关注 Supervised Learning 和 Neural Networks 章节。',
        sources: [{ title: 'CS401 Syllabus §5.1 Grading Policy', type: 'syllabus' }],
      },
      { id: 3, role: 'user', content: '我现在 B+，还能拿 A 吗？', createdAt: '14:32' },
      {
        id: 4, role: 'assistant', createdAt: '14:32',
        content: '根据你当前的成绩记录：\n\n- 当前总分：**87.5%** (B+)\n- A 门槛：**93%**\n\n| 目标等级 | Final 需考 |\n|---------|----------|\n| A (93%) | 97分以上 |\n| A- (90%) | 91分 |\n| B+ (87%) | 保持当前水平 |\n\nFinal 考到 **91分** 可以冲 A-，是一个比较现实的目标。',
        sources: [{ title: 'CS401 Syllabus §5.1', type: 'syllabus' }],
      },
      { id: 5, role: 'user', content: '帮我预约 Prof. Kim 的 Office Hour', createdAt: '14:35' },
      {
        id: 6, role: 'assistant', createdAt: '14:35',
        content: '好的！我来帮你预约 Prof. Kim 的 Office Hour。\n\n**可选时段：**\n\n| 日期 | 时间 | 状态 |\n|------|------|------|\n| 周二 | 14:00-16:00 | ✅ 可预约 |\n| 周四 | 10:00-12:00 | ✅ 可预约 |\n\n请问你想预约哪个时段？需要讨论什么议题？',
        sources: [{ title: 'CS401 Syllabus §2.3 Office Hours', type: 'syllabus' }],
      },
    ],
  },
  {
    id: 2,
    title: '毕业要求咨询',
    createdAt: '4/10 09:15',
    messages: [
      { id: 7, role: 'user', content: '我还差多少学分才能毕业？', createdAt: '09:15' },
      {
        id: 8, role: 'assistant', createdAt: '09:15',
        content: '根据你的学分记录：\n\n- 已修学分：**78 学分**\n- 毕业要求：**120 学分**\n- 剩余需修：**42 学分**\n\n按每学期15学分计算，你还需要 **3个学期** 完成剩余学分。\n\n⚠️ 注意：CS专业要求至少 **45学分** 为专业课，请确认你的专业课学分是否达标。',
        sources: [{ title: '毕业要求文件 §3.1', type: 'policy' }],
      },
    ],
  },
]

// ---------- Essay Sample Text ----------
export const mockEssayText = `The rapid advancement of artificial intelligence (AI) has fundamentally transformed the landscape of modern education. As institutions increasingly adopt AI-powered tools for personalized learning, assessment, and administrative tasks, a critical examination of both opportunities and challenges becomes imperative.

Smith (2019) argues that AI-driven adaptive learning platforms have demonstrated a 23% improvement in student outcomes across STEM disciplines. However, this statistic warrants careful scrutiny. The study's sample was limited to well-resourced universities, raising questions about generalizability to community colleges and under-resourced institutions.

Furthermore, the ethical implications of AI in education cannot be overlooked. The data shows significant improvements in efficiency, yet concerns about algorithmic bias in automated grading systems persist. Williams and Chen (2021) documented instances where AI assessment tools systematically undervalued creative writing approaches that deviated from conventional academic structures.

In conclusion, while AI presents transformative potential for education, its implementation must be guided by principles of equity, transparency, and human oversight. The evidence suggests that a hybrid approach—combining AI efficiency with human judgment—yields the most promising outcomes for diverse student populations.`
