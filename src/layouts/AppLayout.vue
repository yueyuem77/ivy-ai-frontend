<template>
  <div class="app-layout">
    <!-- Left Icon Sidebar -->
    <aside class="icon-sidebar">
      <div class="icon-sidebar__brand">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      <nav class="icon-sidebar__nav">
        <button
          v-for="item in navItems"
          :key="item.path"
          :class="['icon-sidebar__item', { 'icon-sidebar__item--active': isActive(item.path) }]"
          @click="navigate(item.path)"
          :title="item.label"
          :aria-label="item.label"
        >
          <svg v-if="item.icon === 'dashboard'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
          </svg>
          <svg v-else-if="item.icon === 'chat'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <svg v-else-if="item.icon === 'assignments'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
          </svg>
          <svg v-else-if="item.icon === 'knowledge'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
        </button>
      </nav>
      <div class="icon-sidebar__bottom">
        <div class="icon-sidebar__avatar" :title="currentUser?.name">
          {{ avatarInitial }}
        </div>
      </div>
    </aside>

    <!-- Top Navbar -->
    <header class="topbar">
      <div class="topbar__left">
        <span class="topbar__logo">Ivy.ai</span>
        <span class="topbar__sep">/</span>
        <template v-if="role === 'teacher'">
          <button
            :class="['topbar__tab', { 'topbar__tab--active': isTeacherTab('assignments') }]"
            @click="navigate('/teacher/assignments')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            作业管理
          </button>
          <button
            :class="['topbar__tab', { 'topbar__tab--active': isTeacherTab('dashboard') }]"
            @click="navigate('/teacher/dashboard')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            学情看板
          </button>
        </template>
        <span v-else class="topbar__title">{{ pageTitle }}</span>
      </div>
      <div class="topbar__right">
        <button class="ivy-btn-icon" title="通知" aria-label="通知">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
        <div class="topbar__user" @click="showDropdown = !showDropdown">
          <div class="topbar__user-avatar">{{ avatarInitial }}</div>
          <span class="topbar__user-name">{{ currentUser?.name }}</span>
          <span class="topbar__user-role">{{ roleLabel }}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          <div v-if="showDropdown" class="topbar__dropdown">
            <button @click="logout">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              退出登录
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- Mini Chat Widget -->
    <ChatMiniWidget v-if="role !== 'admin'" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import ChatMiniWidget from '../components/ChatMiniWidget.vue'

const router = useRouter()
const route = useRoute()
const showDropdown = ref(false)

const role = computed(() => route.meta.role as string || 'student')

const currentUser = computed(() => {
  const stored = localStorage.getItem('ivy_user')
  if (stored) return JSON.parse(stored)
  return null
})

const avatarInitial = computed(() => {
  const name = currentUser.value?.name || ''
  return name.charAt(0)
})

const roleLabel = computed(() => {
  const map: Record<string, string> = { student: '学生', teacher: '教师', admin: '管理员' }
  return map[role.value] || ''
})

const pageTitle = computed(() => {
  const map: Record<string, string> = {
    StudentDashboard: '学情概览',
    CourseDetail: '课程详情',
    GradeFeedback: '成绩反馈',
    StudentChat: 'AI 助手',
    KnowledgeBase: '知识库管理',
  }
  return map[route.name as string] || ''
})

const navItems = computed(() => {
  if (role.value === 'student') {
    return [
      { icon: 'dashboard', label: '学情看板', path: '/student/dashboard' },
      { icon: 'chat', label: 'AI 助手', path: '/student/chat' },
    ]
  } else if (role.value === 'teacher') {
    return [
      { icon: 'assignments', label: '作业管理', path: '/teacher/assignments' },
      { icon: 'dashboard', label: '学情看板', path: '/teacher/dashboard' },
    ]
  } else {
    return [
      { icon: 'knowledge', label: '知识库', path: '/admin/knowledge' },
    ]
  }
})

function isActive(path: string) {
  return route.path.startsWith(path)
}

function isTeacherTab(tab: string) {
  return route.path.includes(tab)
}

function navigate(path: string) {
  router.push(path)
  showDropdown.value = false
}

function logout() {
  localStorage.removeItem('ivy_user')
  router.push('/login')
}
</script>

<style scoped>
.app-layout {
  display: grid;
  grid-template-columns: var(--ivy-sidebar-width) 1fr;
  grid-template-rows: var(--ivy-topbar-height) 1fr;
  grid-template-areas:
    "sidebar topbar"
    "sidebar main";
  min-height: 100vh;
  background: var(--ivy-bg);
}

/* Icon Sidebar */
.icon-sidebar {
  grid-area: sidebar;
  background: var(--ivy-nav-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
  z-index: 100;
}

.icon-sidebar__brand {
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.icon-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.icon-sidebar__item {
  width: 44px;
  height: 44px;
  border-radius: var(--ivy-radius);
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--ivy-transition);
  position: relative;
  color: var(--ivy-nav-text-muted);
}

.icon-sidebar__item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--ivy-nav-text);
}

.icon-sidebar__item:focus-visible {
  outline: 2px solid var(--ivy-secondary);
  outline-offset: -2px;
}

.icon-sidebar__item--active {
  background: rgba(8, 145, 178, 0.2);
  color: var(--ivy-secondary);
}

.icon-sidebar__item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 3px;
  background: var(--ivy-secondary);
  border-radius: 0 2px 2px 0;
}

.icon-sidebar__bottom {
  margin-top: auto;
}

.icon-sidebar__avatar {
  width: 36px;
  height: 36px;
  border-radius: var(--ivy-radius-full);
  background: linear-gradient(135deg, var(--ivy-primary), var(--ivy-secondary));
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: box-shadow var(--ivy-transition);
}

.icon-sidebar__avatar:hover {
  box-shadow: 0 0 0 2px var(--ivy-secondary);
}

/* Top Navbar */
.topbar {
  grid-area: topbar;
  background: var(--ivy-surface);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--ivy-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 90;
}

.topbar__left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.topbar__logo {
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: var(--ivy-primary);
}

.topbar__sep {
  color: var(--ivy-text-muted);
  font-size: 14px;
}

.topbar__title {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--ivy-text);
}

.topbar__tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 16px 12px;
  border: none;
  background: none;
  font-family: 'Open Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--ivy-text-secondary);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all var(--ivy-transition);
}

.topbar__tab:hover {
  color: var(--ivy-primary);
}

.topbar__tab:focus-visible {
  outline: 2px solid var(--ivy-primary);
  outline-offset: -2px;
}

.topbar__tab--active {
  color: var(--ivy-primary);
  border-bottom-color: var(--ivy-primary);
}

.topbar__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.topbar__user {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: var(--ivy-radius-full);
  position: relative;
  transition: background var(--ivy-transition);
}

.topbar__user:hover {
  background: var(--ivy-surface-hover);
}

.topbar__user-avatar {
  width: 28px;
  height: 28px;
  border-radius: var(--ivy-radius-full);
  background: linear-gradient(135deg, var(--ivy-primary), var(--ivy-secondary));
  color: #fff;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.topbar__user-name {
  font-size: 14px;
  font-weight: 500;
}

.topbar__user-role {
  font-size: 12px;
  color: var(--ivy-text-muted);
}

.topbar__dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: var(--ivy-surface-solid);
  border: 1px solid var(--ivy-border-solid);
  border-radius: var(--ivy-radius);
  box-shadow: var(--ivy-shadow-lg);
  overflow: hidden;
  z-index: 200;
  min-width: 160px;
}

.topbar__dropdown button {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  border: none;
  background: none;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: background var(--ivy-transition);
  color: var(--ivy-text);
}

.topbar__dropdown button:hover {
  background: var(--ivy-surface-hover);
  color: var(--ivy-danger);
}

/* Main Content */
.main-content {
  grid-area: main;
  padding: 24px;
  overflow-y: auto;
  background: var(--ivy-bg);
}
</style>
