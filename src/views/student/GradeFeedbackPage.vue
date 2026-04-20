<template>
  <div>
    <div class="fb-header">
      <div class="breadcrumb">
        <router-link to="/student/dashboard">学情概览</router-link> &gt;
        <router-link to="/student/course/1">CS401</router-link> &gt;
        <span>Essay 3 反馈</span>
      </div>
      <span class="fb-score-badge">88/100 · B+</span>
    </div>
    <div class="fb-split">
      <div class="fb-left ivy-card">
        <h3 class="card-title">学生原文</h3>
        <div class="essay-text" v-html="highlightedEssay"></div>
      </div>
      <div class="fb-right">
        <div class="ivy-card">
          <h3 class="card-title">维度评分</h3>
          <div v-for="d in dimensions" :key="d.name" class="score-bar">
            <div class="score-bar__label">{{ d.name }}</div>
            <div class="score-bar__track">
              <div class="score-bar__fill" :style="{ width: d.aiScore + '%', background: barColor(d.aiScore) }"></div>
            </div>
            <div class="score-bar__value">{{ d.aiScore }}/100</div>
          </div>
        </div>
        <div class="ivy-card">
          <h3 class="card-title">教师反馈</h3>
          <div v-for="d in dimensions" :key="d.name" class="feedback-item">
            <strong>{{ d.name }}：</strong>{{ d.aiFeedback }}
          </div>
        </div>
        <div class="ivy-card">
          <h3 class="card-title">改进建议</h3>
          <div class="suggestion-list">
            <div class="suggestion-item"><span class="snum">①</span> 在论点段增加 1-2 句反驳预设，增强说服力</div>
            <div class="suggestion-item"><span class="snum">②</span> 每次引用后补充 1 句解释其与论点的关系</div>
            <div class="suggestion-item"><span class="snum">③</span> 参考 Purdue OWL 的 Evidence Integration 指南</div>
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
  if (score >= 85) return 'var(--ivy-success)'
  if (score >= 75) return 'var(--ivy-primary)'
  return 'var(--ivy-warning)'
}
</script>

<style scoped>
.fb-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.breadcrumb { font-size: 14px; color: var(--ivy-text-secondary); }
.breadcrumb a { color: var(--ivy-primary); }
.fb-score-badge { background: var(--ivy-primary); color: #fff; padding: 6px 16px; border-radius: var(--ivy-radius-full); font-weight: 600; font-family: 'Outfit', sans-serif; }
.fb-split { display: grid; grid-template-columns: 55% 45%; gap: 20px; }
.fb-left { max-height: calc(100vh - 200px); overflow-y: auto; }
.fb-right { display: flex; flex-direction: column; gap: 16px; }
.card-title { font-size: 15px; color: var(--ivy-text-secondary); font-weight: 600; margin-bottom: 12px; }
.essay-text { font-size: 14px; line-height: 1.8; color: var(--ivy-text); }
.essay-text :deep(p) { margin-bottom: 12px; }
.essay-text :deep(.highlight-warn) { background: #FFF9DB; padding: 2px 4px; border-left: 3px solid var(--ivy-warning); }
.essay-text :deep(.highlight-error) { background: #FFE3E3; padding: 2px 4px; border-left: 3px solid var(--ivy-danger); }
.score-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.score-bar__label { width: 80px; font-size: 13px; font-weight: 500; }
.score-bar__track { flex: 1; height: 8px; background: var(--ivy-border); border-radius: 4px; overflow: hidden; }
.score-bar__fill { height: 100%; border-radius: 4px; transition: width 0.8s ease; }
.score-bar__value { width: 60px; text-align: right; font-size: 13px; font-weight: 600; }
.feedback-item { font-size: 14px; padding: 8px 0; border-bottom: 1px solid var(--ivy-border); line-height: 1.6; }
.feedback-item:last-child { border-bottom: none; }
.suggestion-list { display: flex; flex-direction: column; gap: 10px; }
.suggestion-item { font-size: 14px; display: flex; gap: 8px; }
.snum { color: var(--ivy-success); font-weight: 700; }
</style>
