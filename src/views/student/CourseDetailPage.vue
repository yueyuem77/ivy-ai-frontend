<template>
  <div>
    <nav class="breadcrumb">
      <router-link to="/student/dashboard">学情概览</router-link>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      <span>{{ course?.code }} {{ course?.name }}</span>
    </nav>
    <div class="detail-grid">
      <div class="ivy-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          作业成绩趋势
        </h3>
        <div class="assignment-list">
          <div v-for="a in assignments" :key="a.id" class="assignment-row" @click="$router.push(`/student/feedback/${a.id}`)">
            <div class="assignment-info">
              <span class="assignment-name">{{ a.title }}</span>
              <span class="assignment-type">{{ a.type === 'essay' ? 'Essay' : 'Quiz' }}</span>
            </div>
            <div class="assignment-scores">
              <span class="score">{{ a.studentScore }}/{{ a.maxScore }}</span>
              <span class="avg">均分 {{ a.classAverage }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ivy-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          Rubric 维度分析
        </h3>
        <div class="radar-placeholder">
          <div class="radar-grid">
            <div v-for="dim in radarDims" :key="dim.name" class="radar-item">
              <div class="radar-bar">
                <div class="radar-bar__fill" :style="{ width: dim.score + '%', background: dim.color }"></div>
              </div>
              <span class="radar-label">{{ dim.name }}</span>
              <span class="radar-score">{{ dim.score }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ivy-card weakpoint-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          AI 薄弱点分析
        </h3>
        <div class="weak-item">
          <div class="weak-marker weak-marker--warning"></div>
          <div>
            <strong>Evidence 引用不足</strong>
            <p>建议：每次引用后补充解释与论点的关系</p>
          </div>
        </div>
        <div class="weak-item">
          <div class="weak-marker weak-marker--danger"></div>
          <div>
            <strong>Thesis 深度不够</strong>
            <p>建议：增加对反面论证的预设与回应</p>
          </div>
        </div>
      </div>
      <div class="ivy-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          课程信息
        </h3>
        <div class="course-meta">
          <span class="ivy-badge ivy-badge--green">Top {{ course?.classRankPercentile }}%</span>
          <p class="course-meta-text">{{ course?.credits }} 学分 · {{ course?.instructorName }} · {{ course?.semester }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { mockCourses, mockAssignments } from '../../mocks/data'

const route = useRoute()
const courseId = computed(() => Number(route.params.id))
const course = computed(() => mockCourses.find(c => c.id === courseId.value))
const assignments = computed(() => mockAssignments.filter(a => a.courseId === courseId.value))

const radarDims = [
  { name: 'Thesis', score: 78, color: '#EF4444' },
  { name: 'Evidence', score: 72, color: '#F59E0B' },
  { name: 'Structure', score: 85, color: '#0891B2' },
  { name: 'Language', score: 90, color: '#22C55E' },
]
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  font-size: 14px;
  color: var(--ivy-text-secondary);
}

.breadcrumb a {
  color: var(--ivy-primary);
}

.breadcrumb svg {
  opacity: 0.5;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.card-title {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  font-weight: 600;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-title svg {
  color: var(--ivy-primary);
}

.assignment-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.assignment-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-radius: var(--ivy-radius);
  cursor: pointer;
  transition: background var(--ivy-transition);
}

.assignment-row:hover {
  background: var(--ivy-surface-hover);
}

.assignment-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.assignment-name {
  font-weight: 500;
  font-size: 14px;
}

.assignment-type {
  font-size: 11px;
  padding: 1px 8px;
  border-radius: var(--ivy-radius-full);
  background: var(--ivy-primary-light);
  color: var(--ivy-primary);
  font-weight: 500;
}

.assignment-scores {
  display: flex;
  align-items: center;
  gap: 12px;
}

.score {
  font-weight: 600;
  color: var(--ivy-primary);
  font-family: 'Poppins', sans-serif;
}

.avg {
  color: var(--ivy-text-muted);
  font-size: 13px;
}

.radar-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.radar-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.radar-bar {
  flex: 1;
  height: 8px;
  background: rgba(8, 145, 178, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.radar-bar__fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s ease;
}

.radar-label {
  width: 70px;
  font-size: 13px;
  font-weight: 500;
}

.radar-score {
  width: 30px;
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
}

.weakpoint-card {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(239, 68, 68, 0.03));
}

.weak-item {
  padding: 12px 0;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  border-bottom: 1px solid var(--ivy-border);
}

.weak-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.weak-marker {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 6px;
}

.weak-marker--warning {
  background: var(--ivy-warning);
}

.weak-marker--danger {
  background: var(--ivy-danger);
}

.weak-item strong {
  font-size: 14px;
  display: block;
  margin-bottom: 2px;
}

.weak-item p {
  font-size: 13px;
  color: var(--ivy-text-secondary);
  margin: 0;
}

.course-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.course-meta-text {
  font-size: 14px;
  color: var(--ivy-text-secondary);
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>