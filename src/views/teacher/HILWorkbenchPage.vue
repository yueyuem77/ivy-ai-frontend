<template>
  <div class="hil-page layout-fullscreen">
    <header class="hil-header">
      <div class="header-left">
        <button class="back-btn" @click="$router.push('/teacher/assignments')" aria-label="返回">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div>
          <h2 class="task-title">王丽 · CS401 Essay 3</h2>
          <span class="task-subtitle">人机协作批改工作台</span>
        </div>
      </div>
      <button class="ivy-btn ivy-btn--cta">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        提交最终评分
      </button>
    </header>
    <div class="hil-content">
      <div class="essay-panel ivy-card">
        <h3 class="panel-title">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          学生原文
        </h3>
        <div class="essay-text" v-html="highlightedEssay"></div>
      </div>
      <div class="review-panel">
        <div v-for="d in dimensions" :key="d.name" :class="['dim-card ivy-card', confClass(d.confidence)]">
          <div class="dim-head">
            <span class="dim-name">{{ d.name }}</span>
            <span :class="['conf-tag', confTagClass(d.confidence)]">
              <span class="conf-dot" :class="`conf-dot--${d.confidence.toLowerCase()}`"></span>
              {{ confText(d.confidence) }}
            </span>
            <span class="dim-score">
              <template v-if="d.scoreRange">{{ d.scoreRange[0] }}–{{ d.scoreRange[1] }}分 (倾向{{ d.aiScore }})</template>
              <template v-else>{{ d.aiScore }}/100</template>
            </span>
          </div>
          <div class="dim-body">
            <svg v-if="d.confidence !== 'HIGH'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; color: var(--ivy-warning)"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            {{ d.aiFeedback }}
          </div>
          <div class="dim-actions">
            <template v-if="d.confidence === 'HIGH'">
              <button class="ivy-btn ivy-btn--success ivy-btn--sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                采纳
              </button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                微调
              </button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                编辑评语
              </button>
            </template>
            <template v-else>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm btn-edit">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                手动打分
              </button>
              <button class="ivy-btn ivy-btn--warning ivy-btn--sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                追问依据
              </button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm btn-alt">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/></svg>
                AI备选
              </button>
              <button class="ivy-btn ivy-btn--danger ivy-btn--sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="10" y1="9" x2="10" y2="13"/></svg>
                标记争议
              </button>
            </template>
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

function confClass(conf: string) {
  if (conf === 'HIGH') return 'dim-card--high'
  if (conf === 'MEDIUM') return 'dim-card--medium'
  return 'dim-card--low'
}
function confTagClass(conf: string) {
  if (conf === 'HIGH') return 'conf-tag--high'
  if (conf === 'MEDIUM') return 'conf-tag--medium'
  return 'conf-tag--low'
}
function confText(conf: string) { return conf === 'HIGH' ? '高置信' : conf === 'MEDIUM' ? '中等置信' : '低置信' }
</script>

<style scoped>
.layout-fullscreen {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 56px);
  margin: -24px;
  background: var(--ivy-bg);
}

.hil-header {
  height: 56px;
  background: var(--ivy-surface-solid);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--ivy-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--ivy-radius);
  border: none;
  background: var(--ivy-bg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ivy-text-secondary);
  transition: all var(--ivy-transition);
}

.back-btn:hover {
  background: var(--ivy-surface-hover);
  color: var(--ivy-primary);
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.task-subtitle {
  font-size: 12px;
  color: var(--ivy-text-muted);
}

.hil-content {
  flex: 1;
  display: grid;
  grid-template-columns: 58% 42%;
  overflow: hidden;
}

.essay-panel {
  margin: 24px 12px 24px 24px;
  overflow-y: auto;
  background: var(--ivy-surface-solid);
}

.review-panel {
  margin: 24px 24px 24px 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-right: 4px;
}

.panel-title {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  margin-bottom: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.panel-title svg {
  color: var(--ivy-primary);
}

.essay-text {
  font-size: 14px;
  line-height: 1.8;
  color: var(--ivy-text);
}

.essay-text :deep(p) { margin-bottom: 12px; }
.essay-text :deep(.highlight-warn) { background: rgba(245, 158, 11, 0.08); border-left: 3px solid var(--ivy-warning); padding: 2px 4px; border-radius: 2px; }
.essay-text :deep(.highlight-error) { background: rgba(239, 68, 68, 0.06); border-left: 3px solid var(--ivy-danger); padding: 2px 4px; border-radius: 2px; }

.dim-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-left-width: 3px;
  border-left-style: solid;
}

.dim-card--high { border-left-color: var(--ivy-success); }
.dim-card--medium { border-left-color: var(--ivy-warning); }
.dim-card--low { border-left-color: var(--ivy-danger); }

.dim-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dim-name {
  font-weight: 600;
  font-size: 15px;
  font-family: 'Poppins', sans-serif;
}

.conf-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: var(--ivy-radius-full);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.conf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.conf-dot--high { background: var(--ivy-success); }
.conf-dot--medium { background: var(--ivy-warning); }
.conf-dot--low { background: var(--ivy-danger); }

.conf-tag--high { color: var(--ivy-success); background: var(--ivy-success-light); }
.conf-tag--medium { color: var(--ivy-warning); background: var(--ivy-warning-light); }
.conf-tag--low { color: var(--ivy-danger); background: var(--ivy-danger-light); }

.dim-score {
  margin-left: auto;
  font-weight: 600;
  color: var(--ivy-text);
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
}

.dim-body {
  font-size: 13px;
  color: var(--ivy-text-secondary);
  line-height: 1.5;
  display: flex;
  gap: 6px;
  align-items: flex-start;
}

.dim-actions {
  display: flex;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
}

.btn-edit {
  color: var(--ivy-primary) !important;
  border-color: var(--ivy-primary) !important;
}

.btn-alt {
  color: #8B5CF6 !important;
  border-color: #8B5CF6 !important;
}

@media (max-width: 1024px) {
  .hil-content { grid-template-columns: 1fr; }
  .essay-panel { margin: 16px; }
  .review-panel { margin: 0 16px 16px; }
}
</style>