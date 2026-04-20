<template>
  <div class="login-page">
    <div class="login-brand">
      <div class="login-brand__content">
        <div class="login-brand__icon">🌿</div>
        <h1 class="login-brand__title">Ivy.ai</h1>
        <p class="login-brand__tagline">你的AI校园助手</p>
      </div>
    </div>
    <div class="login-form-area">
      <div class="login-card">
        <h2 class="login-card__title">登录 Ivy.ai</h2>
        <p class="login-card__subtitle">请输入账号密码登录系统</p>
        <form @submit.prevent="handleLogin" class="login-card__form">
          <div class="form-group">
            <label class="form-label">用户名</label>
            <input
              v-model="username"
              class="ivy-input"
              placeholder="请输入用户名"
              type="text"
              autocomplete="username"
            />
          </div>
          <div class="form-group">
            <label class="form-label">密码</label>
            <div class="password-wrapper">
              <input
                v-model="password"
                class="ivy-input"
                placeholder="请输入密码"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
              />
              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
              >{{ showPassword ? '🙈' : '👁️' }}</button>
            </div>
          </div>
          <p v-if="error" class="login-error">{{ error }}</p>
          <button type="submit" class="ivy-btn ivy-btn--primary ivy-btn--lg login-btn" :disabled="loading">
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

  // Simulate network delay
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
  flex: 0 0 45%;
  background: linear-gradient(135deg, #2D6BE4 0%, #1D4FA0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-brand::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 60%);
}

.login-brand__content {
  text-align: center;
  color: #fff;
  position: relative;
  z-index: 1;
}

.login-brand__icon {
  font-size: 64px;
  margin-bottom: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.login-brand__title {
  font-family: 'Outfit', sans-serif;
  font-size: 48px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 8px;
}

.login-brand__tagline {
  font-size: 18px;
  opacity: 0.85;
}

.login-form-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 400px;
}

.login-card__title {
  font-size: 28px;
  margin-bottom: 4px;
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

.password-wrapper {
  position: relative;
}

.password-wrapper .ivy-input {
  padding-right: 44px;
}

.password-toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px;
}

.login-error {
  color: var(--ivy-danger);
  font-size: 14px;
  margin: -8px 0;
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  margin-top: 8px;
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
  border-top: 1px solid var(--ivy-border);
  text-align: center;
}

.login-card__footer p {
  font-size: 12px;
  color: var(--ivy-text-muted);
  line-height: 1.8;
}
</style>
