<template>
  <div class="login-page">
    <div class="login-brand">
      <div class="login-brand__content">
        <div class="login-brand__icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <h1 class="login-brand__title">Ivy.ai</h1>
        <p class="login-brand__tagline">你的 AI 校园助手</p>
        <div class="login-brand__features">
          <div class="feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            <span>智能学情分析</span>
          </div>
          <div class="feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>AI 问答助手</span>
          </div>
          <div class="feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>人机协作批改</span>
          </div>
        </div>
      </div>
    </div>
    <div class="login-form-area">
      <div class="login-card">
        <h2 class="login-card__title">登录 Ivy.ai</h2>
        <p class="login-card__subtitle">请输入账号密码登录系统</p>
        <form @submit.prevent="handleLogin" class="login-card__form">
          <div class="form-group">
            <label class="form-label" for="username">用户名</label>
            <div class="input-wrapper">
              <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input
                id="username"
                v-model="username"
                class="ivy-input input-with-icon"
                placeholder="请输入用户名"
                type="text"
                autocomplete="username"
              />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="password">密码</label>
            <div class="input-wrapper">
              <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <input
                id="password"
                v-model="password"
                class="ivy-input input-with-icon"
                placeholder="请输入密码"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
              />
              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
                :aria-label="showPassword ? '隐藏密码' : '显示密码'"
              >
                <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>
          </div>
          <p v-if="error" class="login-error">{{ error }}</p>
          <button type="submit" class="ivy-btn ivy-btn--cta ivy-btn--lg login-btn" :disabled="loading">
            <span v-if="loading" class="login-spinner"></span>
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>
        <div class="login-card__footer">
          <p>测试账号：alex_chen / prof_kim / admin_li</p>
          <p>密码：ivy2026</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { mockUsers } from '../mocks/data'

const router = useRouter()
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  error.value = ''
  loading.value = true

  await new Promise(r => setTimeout(r, 800))

  const user = mockUsers[username.value]
  if (!user || user.password !== password.value) {
    error.value = '用户名或密码错误'
    loading.value = false
    return
  }

  localStorage.setItem('ivy_user', JSON.stringify(user.profile))
  loading.value = false

  const role = user.profile.role
  if (role === 'student') router.push('/student/dashboard')
  else if (role === 'teacher') router.push('/teacher/assignments')
  else router.push('/admin/knowledge')
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
}

.login-brand {
  flex: 0 0 42%;
  background: linear-gradient(135deg, #0891B2 0%, #0E7490 40%, #155E75 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-brand::before {
  content: '';
  position: absolute;
  top: -40%;
  right: -20%;
  width: 80%;
  height: 80%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 60%);
  border-radius: 50%;
}

.login-brand::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -10%;
  width: 60%;
  height: 60%;
  background: radial-gradient(circle, rgba(8, 145, 178, 0.2) 0%, transparent 50%);
  border-radius: 50%;
}

.login-brand__content {
  text-align: center;
  color: #fff;
  position: relative;
  z-index: 1;
  padding: 0 40px;
}

.login-brand__icon {
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  animation: floatBrand 3s ease-in-out infinite;
}

@keyframes floatBrand {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.login-brand__title {
  font-family: 'Poppins', sans-serif;
  font-size: 44px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 8px;
}

.login-brand__tagline {
  font-size: 18px;
  opacity: 0.85;
  margin-bottom: 40px;
}

.login-brand__features {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  opacity: 0.9;
}

.feature-item svg {
  flex-shrink: 0;
  opacity: 0.8;
}

.login-form-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ivy-bg);
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  background: var(--ivy-surface);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--ivy-radius-xl);
  border: 1px solid var(--ivy-glass-border);
  box-shadow: var(--ivy-shadow-lg);
}

.login-card__title {
  font-size: 28px;
  margin-bottom: 4px;
  color: var(--ivy-text);
}

.login-card__subtitle {
  color: var(--ivy-text-secondary);
  font-size: 14px;
  margin-bottom: 32px;
}

.login-card__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--ivy-text);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 12px;
  color: var(--ivy-text-muted);
  pointer-events: none;
}

.input-with-icon {
  padding-left: 36px;
}

.password-toggle {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--ivy-text-muted);
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color var(--ivy-transition);
}

.password-toggle:hover {
  color: var(--ivy-primary);
}

.login-error {
  color: var(--ivy-danger);
  font-size: 14px;
  margin: -8px 0;
}

.login-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 4px;
  border-radius: var(--ivy-radius);
}

.login-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.login-card__footer {
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid var(--ivy-border-solid);
  text-align: center;
}

.login-card__footer p {
  font-size: 12px;
  color: var(--ivy-text-muted);
  line-height: 1.8;
}

@media (max-width: 768px) {
  .login-brand {
    display: none;
  }

  .login-form-area {
    padding: 24px;
  }

  .login-card {
    padding: 28px;
  }
}
</style>