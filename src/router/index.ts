import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginPage.vue')
  },
  {
    path: '/student',
    component: () => import('../layouts/AppLayout.vue'),
    meta: { role: 'student' },
    children: [
      {
        path: 'dashboard',
        name: 'StudentDashboard',
        component: () => import('../views/student/DashboardPage.vue')
      },
      {
        path: 'course/:id',
        name: 'CourseDetail',
        component: () => import('../views/student/CourseDetailPage.vue')
      },
      {
        path: 'feedback/:id',
        name: 'GradeFeedback',
        component: () => import('../views/student/GradeFeedbackPage.vue')
      },
      {
        path: 'chat',
        name: 'StudentChat',
        component: () => import('../views/student/ChatPage.vue')
      }
    ]
  },
  {
    path: '/teacher',
    component: () => import('../layouts/AppLayout.vue'),
    meta: { role: 'teacher' },
    children: [
      {
        path: 'assignments',
        name: 'TeacherAssignments',
        component: () => import('../views/teacher/AssignmentsPage.vue')
      },
      {
        path: 'review/:id',
        name: 'HILWorkbench',
        component: () => import('../views/teacher/HILWorkbenchPage.vue')
      },
      {
        path: 'dashboard',
        name: 'TeacherDashboard',
        component: () => import('../views/teacher/DashboardPage.vue')
      }
    ]
  },
  {
    path: '/admin',
    component: () => import('../layouts/AppLayout.vue'),
    meta: { role: 'admin' },
    children: [
      {
        path: 'knowledge',
        name: 'KnowledgeBase',
        component: () => import('../views/admin/KnowledgeBasePage.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
