<template>
  <div class="hil-page layout-fullscreen">
    <header class="hil-header">
      <div class="header-left">
        <button class="back-btn" @click="$router.push('/teacher/assignments')">←</button>
        <h2 class="task-title">王丽 · CS401 Essay 3</h2>
      </div>
      <button class="ivy-btn ivy-btn--primary">提交最终评分</button>
    </header>
    <div class="hil-content">
      <div class="essay-panel ivy-card">
        <h3 class="panel-title">学生原文</h3>
        <div class="essay-text" v-html="highlightedEssay"></div>
      </div>
      <div class="review-panel">
        <div v-for="d in dimensions" :key="d.name" :class="['dim-card ivy-card', confClass(d.confidence)]">
          <div class="dim-head">
            <span class="dim-name">{{ d.name }}</span>
            <span :class="['conf-tag', confTagClass(d.confidence)]">{{ confText(d.confidence) }}</span>
            <span class="dim-score">
              <template v-if="d.scoreRange">{{ d.scoreRange[0] }}–{{ d.scoreRange[1] }}分 (倾向{{ d.aiScore }})</template>
              <template v-else>{{ d.aiScore }}/100</template>
            </span>
          </div>
          <div class="dim-body">
            <span v-if="d.confidence !== 'HIGH'">⚠️ </span>{{ d.aiFeedback }}
          </div>
          <div class="dim-actions">
            <template v-if="d.confidence === 'HIGH'">
              <button class="ivy-btn ivy-btn--success ivy-btn--sm">✅ 采纳</button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm">✏️ 微调</button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm">💬 编辑评语</button>
            </template>
            <template v-else>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm btn-edit">✏️ 手动打分</button>
              <button class="ivy-btn ivy-btn--warning ivy-btn--sm">❓ 追问依据</button>
              <button class="ivy-btn ivy-btn--outline ivy-btn--sm btn-alt">🤖 AI备选</button>
              <button class="ivy-btn ivy-btn--danger ivy-btn--sm">🚩 标记争议</button>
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
function confText(conf: string) { return conf === 'HIGH' ? '🟢 高置信' : conf === 'MEDIUM' ? '🟡 中等置信' : '🔴 低置信' }
</script>

<style scoped>
.layout-fullscreen { display: flex; flex-direction: column; height: calc(100vh - 56px); margin: -24px; background: var(--ivy-bg); }
.hil-header { height: 56px; background: #fff; border-bottom: 1px solid var(--ivy-border); display: flex; justify-content: space-between; align-items: center; padding: 0 24px; flex-shrink: 0; }
.header-left { display: flex; align-items: center; gap: 16px; }
.back-btn { background: none; border: none; font-size: 20px; cursor: pointer; color: var(--ivy-text-secondary); }
.task-title { font-size: 16px; font-weight: 600; margin: 0; }
.hil-content { flex: 1; display: grid; grid-template-columns: 58% 42%; overflow: hidden; }
.essay-panel { margin: 24px 12px 24px 24px; overflow-y: auto; background: #fff; }
.review-panel { margin: 24px 24px 24px 12px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding-right: 4px; }
.panel-title { font-size: 15px; color: var(--ivy-text-secondary); margin-bottom: 16px; }
.essay-text { font-size: 14px; line-height: 1.8; color: var(--ivy-text); }
.essay-text :deep(p) { margin-bottom: 12px; }
.essay-text :deep(.highlight-warn) { background: #FFF9DB; border-left: 3px solid var(--ivy-warning); padding: 2px 4px; }
.essay-text :deep(.highlight-error) { background: #FFE3E3; border-left: 3px solid var(--ivy-danger); padding: 2px 4px; }

.dim-card { display: flex; flex-direction: column; gap: 12px; border-left-width: 3px; border-left-style: solid; border-radius: var(--ivy-radius-md); }
.dim-card--high { border-left-color: var(--ivy-success); }
.dim-card--medium { border-left-color: var(--ivy-warning); }
.dim-card--low { border-left-color: var(--ivy-danger); }

.dim-head { display: flex; align-items: center; gap: 12px; }
.dim-name { font-weight: 600; font-size: 15px; }
.conf-tag { font-size: 12px; padding: 2px 6px; border-radius: 4px; font-weight: 500; }
.conf-tag--high { color: var(--ivy-success); background: var(--ivy-secondary-light); }
.conf-tag--medium { color: var(--ivy-warning); background: #FFF3E0; }
.conf-tag--low { color: var(--ivy-danger); background: #FFEBEE; }
.dim-score { margin-left: auto; font-weight: 600; color: var(--ivy-text); }

.dim-body { font-size: 13px; color: var(--ivy-text-secondary); line-height: 1.5; }
.dim-actions { display: flex; gap: 8px; margin-top: 4px; }
.btn-edit { color: var(--ivy-primary); border-color: var(--ivy-primary); }
.btn-alt { color: #8A00FF; border-color: #8A00FF; }
</style>
