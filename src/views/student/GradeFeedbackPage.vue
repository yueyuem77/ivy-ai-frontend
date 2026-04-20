<template>
  <div>
    <nav class="breadcrumb">
      <router-link to="/student/dashboard">学情概览</router-link>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      <router-link to="/student/course/1">CS401</router-link>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      <span>Essay 3 反馈</span>
    </nav>
    <div class="fb-header">
      <div>
        <h1 class="fb-title">Essay 3 反馈</h1>
        <p class="fb-subtitle">CS401 Machine Learning</p>
      </div>
      <span class="fb-score-badge">88/100 · B+</span>
    </div>
    <div class="fb-split">
      <div class="fb-left ivy-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          学生原文
        </h3>
        <div class="essay-text" v-html="highlightedEssay"></div>
      </div>
      <div class="fb-right">
        <div class="ivy-card">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>
            维度评分
          </h3>
          <div v-for="d in dimensions" :key="d.name" class="score-bar">
            <div class="score-bar__label">{{ d.name }}</div>
            <div class="score-bar__track">
              <div class="score-bar__fill" :style="{ width: d.aiScore + '%', background: barColor(d.aiScore) }"></div>
            </div>
            <div class="score-bar__value">{{ d.aiScore }}/100</div>
          </div>
        </div>
        <div class="ivy-card">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            教师反馈
          </h3>
          <div v-for="d in dimensions" :key="d.name" class="feedback-item">
            <strong>{{ d.name }}：</strong>{{ d.aiFeedback }}
          </div>
        </div>
        <div class="ivy-card">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            改进建议
          </h3>
          <div class="suggestion-list">
            <div class="suggestion-item">
              <div class="suggestion-num">1</div>
              <span>在论点段增加 1-2 句反驳预设，增强说服力</span>
            </div>
            <div class="suggestion-item">
              <div class="suggestion-num">2</div>
              <span>每次引用后补充 1 句解释其与论点的关系</span>
            </div>
            <div class="suggestion-item">
              <div class="suggestion-num">3</div>
              <span>参考 Purdue OWL 的 Evidence Integration 指南</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { mockDimensions, mockEssayText } from '../../mocks/data'

const dimensions = mockDimensions

const highlightedEssay = computed(() => {
  let text = mockEssayText
  text = text.replace(
    'Smith (2019) argues that AI-driven adaptive learning platforms have demonstrated a 23% improvement in student outcomes across STEM disciplines. However, this statistic warrants careful scrutiny.',
    '<mark class="highlight-warn">Smith (2019) argues that AI-driven adaptive learning platforms have demonstrated a 23% improvement in student outcomes across STEM disciplines. However, this statistic warrants careful scrutiny.</mark>'
  )
  text = text.replace(
    'The data shows significant improvements in efficiency, yet concerns about algorithmic bias in automated grading systems persist.',
    '<mark class="highlight-error">The data shows significant improvements in efficiency, yet concerns about algorithmic bias in automated grading systems persist.</mark>'
  )
  return text.replace(/\n\n/g, '</p><p>')
})

function barColor(score: number) {
  if (score >= 85) return 'var(--ivy-cta)'
  if (score >= 75) return 'var(--ivy-primary)'
  return 'var(--ivy-warning)'
}
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
  font-size: 14px;
  color: var(--ivy-text-secondary);
}

.breadcrumb a { color: var(--ivy-primary); }
.breadcrumb svg { opacity: 0.5; }

.fb-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.fb-title {
  font-size: 22px;
  color: var(--ivy-text);
}

.fb-subtitle {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  margin-top: 2px;
}

.fb-score-badge {
  background: linear-gradient(135deg, var(--ivy-primary), var(--ivy-secondary));
  color: #fff;
  padding: 6px 18px;
  border-radius: var(--ivy-radius-full);
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
}

.fb-split {
  display: grid;
  grid-template-columns: 55% 45%;
  gap: 20px;
}

.fb-left {
  max-height: calc(100vh - 200px);
  overflow-y: auto;
}

.fb-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-title {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  font-weight: 600;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-title svg {
  color: var(--ivy-primary);
}

.essay-text {
  font-size: 14px;
  line-height: 1.8;
  color: var(--ivy-text);
}

.essay-text :deep(p) { margin-bottom: 12px; }
.essay-text :deep(.highlight-warn) { background: rgba(245, 158, 11, 0.1); padding: 2px 4px; border-left: 3px solid var(--ivy-warning); border-radius: 2px; }
.essay-text :deep(.highlight-error) { background: rgba(239, 68, 68, 0.08); padding: 2px 4px; border-left: 3px solid var(--ivy-danger); border-radius: 2px; }

.score-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.score-bar__label {
  width: 80px;
  font-size: 13px;
  font-weight: 500;
}

.score-bar__track {
  flex: 1;
  height: 8px;
  background: rgba(8, 145, 178, 0.08);
  border-radius: 4px;
  overflow: hidden;
}

.score-bar__fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s ease;
}

.score-bar__value {
  width: 60px;
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
}

.feedback-item {
  font-size: 14px;
  padding: 10px 0;
  border-bottom: 1px solid var(--ivy-border);
  line-height: 1.6;
}

.feedback-item:last-child { border-bottom: none; }
.feedback-item strong { color: var(--ivy-text); }

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.suggestion-item {
  font-size: 14px;
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.suggestion-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ivy-success-light);
  color: var(--ivy-cta);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
  font-family: 'Poppins', sans-serif;
}

@media (max-width: 768px) {
  .fb-split { grid-template-columns: 1fr; }
  .fb-left { max-height: none; }
}
</style>