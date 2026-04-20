<template>
  <div class="app-layout">
    <!-- Left Icon Sidebar -->
    <aside class="icon-sidebar">
      <div class="icon-sidebar__brand">🌿</div>
      <nav class="icon-sidebar__nav">
        <button
          v-for="item in navItems"
          :key="item.path"
          :class="['icon-sidebar__item', { 'icon-sidebar__item--active': isActive(item.path) }]"
          @click="navigate(item.path)"
          :title="item.label"
        >
          <span class="icon-sidebar__icon">{{ item.icon }}</span>
        </button>
      </nav>
      <div class="icon-sidebar__bottom">
        <span class="icon-sidebar__avatar">{{ currentUser?.avatar }}</span>
      </div>
    </aside>

    <!-- Top Navbar -->
    <header class="topbar">
      <div class="topbar__left">
        <span class="topbar__logo">Ivy.ai</span>
        <span class="topbar__sep">·</span>
        <template v-if="role === 'teacher'">
          <button
            :class="['topbar__tab', { 'topbar__tab--active': isTeacherTab('assignments') }]"
            @click="navigate('/teacher/assignments')"
          >📋 作业管理</button>
          <button
            :class="['topbar__tab', { 'topbar__tab--active': isTeacherTab('dashboard') }]"
            @click="navigate('/teacher/dashboard')"
          >📊 学情看板</button>
        </template>
        <span v-else class="topbar__title">{{ pageTitle }}</span>
      </div>
      <div class="topbar__right">
        <button class="topbar__icon-btn" title="通知">🔔</button>
        <div class="topbar__user" @click="showDropdown = !showDropdown">
          <span class="topbar__user-avatar">{{ currentUser?.avatar }}</span>
          <span class="topbar__user-name">{{ currentUser?.name }}</span>
          <span class="topbar__user-role">{{ roleLabel }}</span>
          <span class="topbar__caret">▾</span>
          <div v-if="showDropdown" class="topbar__dropdown">
            <button @click="logout">退出登录</button>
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
      { icon: '📊', label: '学情看板', path: '/student/dashboard' },
      { icon: '💬', label: 'AI 助手', path: '/student/chat' },
    ]
  } else if (role.value === 'teacher') {
    return [
      { icon: '📋', label: '作业管理', path: '/teacher/assignments' },
      { icon: '📊', label: '学情看板', path: '/teacher/dashboard' },
    ]
  } else {
    return [
      { icon: '📚', label: '知识库', path: '/admin/knowledge' },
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
}

/* Icon Sidebar */
.icon-sidebar {
  grid-area: sidebar;
  background: var(--ivy-nav-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  z-index: 100;
}

.icon-sidebar__brand {
  font-size: 24px;
  margin-bottom: 24px;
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
  transition: background var(--ivy-transition);
  position: relative;
}

.icon-sidebar__item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.icon-sidebar__item--active {
  background: rgba(255, 255, 255, 0.15);
}

.icon-sidebar__item--active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  background: #fff;
  border-radius: 0 2px 2px 0;
}

.icon-sidebar__icon {
  font-size: 20px;
}

.icon-sidebar__bottom {
  margin-top: auto;
}

.icon-sidebar__avatar {
  font-size: 24px;
}

/* Top Navbar */
.topbar {
  grid-area: topbar;
  background: var(--ivy-surface);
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
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: var(--ivy-primary);
}

.topbar__sep {
  color: var(--ivy-text-muted);
}

.topbar__title {
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--ivy-text);
}

.topbar__tab {
  padding: 16px 12px;
  border: none;
  background: none;
  font-family: 'Inter', sans-serif;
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

.topbar__tab--active {
  color: var(--ivy-primary);
  border-bottom-color: var(--ivy-primary);
}

.topbar__right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.topbar__icon-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: none;
  border-radius: var(--ivy-radius);
  cursor: pointer;
  font-size: 16px;
  transition: background var(--ivy-transition);
}

.topbar__icon-btn:hover {
  background: var(--ivy-surface-hover);
}

.topbar__user {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: var(--ivy-radius);
  position: relative;
  transition: background var(--ivy-transition);
}

.topbar__user:hover {
  background: var(--ivy-surface-hover);
}

.topbar__user-avatar {
  font-size: 20px;
}

.topbar__user-name {
  font-size: 14px;
  font-weight: 500;
}

.topbar__user-role {
  font-size: 12px;
  color: var(--ivy-text-muted);
}

.topbar__caret {
  font-size: 10px;
  color: var(--ivy-text-muted);
}

.topbar__dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  background: var(--ivy-surface);
  border: 1px solid var(--ivy-border);
  border-radius: var(--ivy-radius);
  box-shadow: var(--ivy-shadow-md);
  overflow: hidden;
  z-index: 200;
}

.topbar__dropdown button {
  display: block;
  width: 100%;
  padding: 10px 20px;
  border: none;
  background: none;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: background var(--ivy-transition);
}

.topbar__dropdown button:hover {
  background: var(--ivy-surface-hover);
}

/* Main Content */
.main-content {
  grid-area: main;
  padding: 24px;
  overflow-y: auto;
  background: var(--ivy-bg);
}
</style>
