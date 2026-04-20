<template>
  <div>
    <div class="breadcrumb">
      <router-link to="/student/dashboard">学情概览</router-link>
      <span> &gt; </span>
      <span>{{ course?.code }} {{ course?.name }}</span>
    </div>
    <div class="detail-grid">
      <div class="ivy-card"><h3 class="card-title">作业成绩趋势</h3><p class="placeholder-text">📈 折线图 — 点击作业节点查看反馈</p>
        <div class="assignment-list">
          <div v-for="a in assignments" :key="a.id" class="assignment-row" @click="$router.push(`/student/feedback/${a.id}`)">
            <span>{{ a.title }}</span><span class="score">{{ a.studentScore }}/{{ a.maxScore }}</span><span class="avg">均分 {{ a.classAverage }}</span>
          </div>
        </div>
      </div>
      <div class="ivy-card"><h3 class="card-title">Rubric 维度分析</h3><p class="placeholder-text">🕸️ 雷达图 — Thesis(78) Evidence(65) Structure(82) Language(90)</p></div>
      <div class="ivy-card weakpoint-card"><h3 class="card-title">AI 薄弱点分析</h3>
        <div class="weak-item">⚠️ Evidence 引用不足 — 建议：每次引用后补充解释与论点的关系</div>
        <div class="weak-item">⚠️ Thesis 深度不够 — 建议：增加对反面论证的预设与回应</div>
      </div>
      <div class="ivy-card"><h3 class="card-title">课程信息</h3>
        <p><span class="ivy-badge ivy-badge--green">Top {{ course?.classRankPercentile }}%</span></p>
        <p>{{ course?.credits }} 学分 · {{ course?.instructorName }} · {{ course?.semester }}</p>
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
</script>

<style scoped>
.breadcrumb { margin-bottom: 20px; font-size: 14px; color: var(--ivy-text-secondary); }
.breadcrumb a { color: var(--ivy-primary); }
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.card-title { font-size: 15px; color: var(--ivy-text-secondary); font-weight: 600; margin-bottom: 12px; }
.placeholder-text { color: var(--ivy-text-muted); font-size: 14px; margin-bottom: 12px; }
.assignment-list { display: flex; flex-direction: column; gap: 8px; }
.assignment-row { display: flex; justify-content: space-between; padding: 8px 12px; border-radius: var(--ivy-radius-sm); cursor: pointer; transition: background 0.15s; font-size: 14px; }
.assignment-row:hover { background: var(--ivy-surface-hover); }
.score { font-weight: 600; color: var(--ivy-primary); }
.avg { color: var(--ivy-text-muted); font-size: 13px; }
.weakpoint-card { background: #FFFBEB; }
.weak-item { padding: 8px 0; font-size: 14px; border-bottom: 1px solid #FEF3C7; }
.weak-item:last-child { border-bottom: none; }
</style>
