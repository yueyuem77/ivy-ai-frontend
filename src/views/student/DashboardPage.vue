<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <div>
        <h1 class="dashboard-title">学情概览</h1>
        <p class="dashboard-subtitle">{{ student?.name }} · {{ student?.major }}</p>
      </div>
    </div>
    <div class="bento-grid">
      <!-- GPA Card -->
      <div class="ivy-card bento-gpa">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          GPA 概览
        </h3>
        <div class="gpa-numbers">
          <div class="gpa-item">
            <span class="gpa-label">本学期</span>
            <span class="gpa-value">{{ student?.semesterGpa }}</span>
          </div>
          <div class="gpa-divider"></div>
          <div class="gpa-item">
            <span class="gpa-label">累计</span>
            <span class="gpa-value gpa-value--secondary">{{ student?.cumulativeGpa }}</span>
          </div>
          <div :class="['gpa-trend', semesterGpaDown ? 'gpa-trend--down' : 'gpa-trend--up']">
            <svg v-if="semesterGpaDown" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/></svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
            {{ gpaDiff }}
          </div>
        </div>
      </div>

      <!-- Credit Progress -->
      <div class="ivy-card bento-credit">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          学分进度
        </h3>
        <div class="credit-ring-wrapper">
          <svg class="credit-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(8,145,178,0.1)" stroke-width="10" />
            <circle
              cx="60" cy="60" r="50" fill="none"
              stroke="url(#creditGrad)" stroke-width="10"
              stroke-linecap="round"
              :stroke-dasharray="`${progress * 314} 314`"
              transform="rotate(-90 60 60)"
              class="credit-ring__progress"
            />
            <defs>
              <linearGradient id="creditGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#0891B2" />
                <stop offset="100%" stop-color="#22C55E" />
              </linearGradient>
            </defs>
            <text x="60" y="55" text-anchor="middle" class="credit-ring__text">
              {{ student?.completedCredits }}/{{ student?.requiredCredits }}
            </text>
            <text x="60" y="72" text-anchor="middle" class="credit-ring__label">学分</text>
          </svg>
        </div>
        <p class="credit-info">已修 {{ student?.completedCredits }} 学分 · 需 {{ student?.requiredCredits }} 学分</p>
      </div>

      <!-- GPA Trend Chart -->
      <div class="ivy-card bento-trend">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
          GPA 趋势
        </h3>
        <div class="chart-area">
          <div class="mini-chart">
            <div class="chart-y-axis">
              <span>4.0</span><span>3.5</span><span>3.0</span>
            </div>
            <div class="chart-body">
              <svg viewBox="0 0 300 150" class="line-chart">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(8,145,178,0.2)" />
                    <stop offset="100%" stop-color="rgba(8,145,178,0)" />
                  </linearGradient>
                </defs>
                <polygon
                  :points="`${gpaChartPoints} 290,150 10,150`"
                  fill="url(#areaGrad)"
                />
                <polyline
                  :points="gpaChartPoints"
                  fill="none"
                  stroke="#0891B2"
                  stroke-width="2.5"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                />
                <circle
                  v-for="(pt, i) in gpaPoints" :key="i"
                  :cx="pt.x" :cy="pt.y" r="4"
                  fill="#0891B2"
                  class="chart-dot"
                />
              </svg>
              <div class="chart-x-axis">
                <span v-for="item in gpaHistory" :key="item.semester">{{ item.semester }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Course List -->
      <div class="ivy-card bento-courses">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          本学期课程
        </h3>
        <table class="ivy-table">
          <thead>
            <tr>
              <th>课程</th>
              <th>等级</th>
              <th>百分比</th>
              <th>班级分位</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="course in courses"
              :key="course.id"
              @click="goToCourse(course.id)"
            >
              <td>
                <span class="course-code">{{ course.code }}</span>
                <span class="course-name">{{ course.name }}</span>
              </td>
              <td><span :class="['grade-badge', gradeClass(course.gradeLetter)]">{{ course.gradeLetter }}</span></td>
              <td>{{ course.gradePercent }}%</td>
              <td><span class="rank-tag">Top {{ course.classRankPercentile }}%</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { mockCourses, mockGpaHistory, mockUsers } from '../../mocks/data'
import type { StudentProfile } from '../../mocks/data'

const router = useRouter()
const courses = mockCourses
const gpaHistory = mockGpaHistory

const student = computed(() => {
  const stored = localStorage.getItem('ivy_user')
  return stored ? JSON.parse(stored) as StudentProfile : null
})

const semesterGpaDown = computed(() => {
  if (!student.value) return true
  return student.value.semesterGpa < student.value.cumulativeGpa
})

const gpaDiff = computed(() => {
  if (!student.value) return '0.00'
  return Math.abs(student.value.cumulativeGpa! - student.value.semesterGpa!).toFixed(2)
})

const progress = computed(() => {
  if (!student.value) return 0
  return student.value.completedCredits / student.value.requiredCredits
})

const gpaPoints = computed(() => {
  return gpaHistory.map((item, i) => ({
    x: (i / (gpaHistory.length - 1)) * 280 + 10,
    y: 150 - ((item.gpa - 3.0) / 1.0) * 140,
  }))
})

const gpaChartPoints = computed(() => {
  return gpaPoints.value.map(p => `${p.x},${p.y}`).join(' ')
})

function gradeClass(grade: string) {
  if (grade.startsWith('A')) return 'grade--a'
  if (grade.startsWith('B')) return 'grade--b'
  if (grade.startsWith('C')) return 'grade--c'
  return 'grade--d'
}

function goToCourse(id: number) {
  router.push(`/student/course/${id}`)
}
</script>

<style scoped>
.dashboard-header {
  margin-bottom: 24px;
}

.dashboard-title {
  font-size: 24px;
  color: var(--ivy-text);
}

.dashboard-subtitle {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  margin-top: 2px;
}

.bento-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 20px;
}

.bento-gpa { grid-column: 1 / 2; }
.bento-credit { grid-column: 2 / 3; }
.bento-trend { grid-column: 1 / 2; }
.bento-courses { grid-column: 2 / 3; grid-row: 2 / 3; }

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

/* GPA Card */
.gpa-numbers {
  display: flex;
  align-items: center;
  gap: 24px;
}

.gpa-item {
  display: flex;
  flex-direction: column;
}

.gpa-label {
  font-size: 13px;
  color: var(--ivy-text-secondary);
  margin-bottom: 4px;
}

.gpa-value {
  font-family: 'Poppins', sans-serif;
  font-size: 40px;
  font-weight: 700;
  color: var(--ivy-primary);
  line-height: 1;
}

.gpa-value--secondary {
  color: var(--ivy-secondary);
}

.gpa-divider {
  width: 1px;
  height: 48px;
  background: var(--ivy-border-solid);
}

.gpa-trend {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: var(--ivy-radius-full);
  display: flex;
  align-items: center;
  gap: 2px;
}

.gpa-trend--down {
  color: var(--ivy-danger);
  background: var(--ivy-danger-light);
}

.gpa-trend--up {
  color: var(--ivy-success);
  background: var(--ivy-success-light);
}

/* Credit Ring */
.credit-ring-wrapper {
  display: flex;
  justify-content: center;
  padding: 8px 0;
}

.credit-ring {
  width: 120px;
  height: 120px;
}

.credit-ring__progress {
  transition: stroke-dasharray 1s ease;
}

.credit-ring__text {
  font-family: 'Poppins', sans-serif;
  font-size: 18px;
  font-weight: 700;
  fill: var(--ivy-text);
}

.credit-ring__label {
  font-size: 11px;
  fill: var(--ivy-text-secondary);
}

.credit-info {
  text-align: center;
  font-size: 13px;
  color: var(--ivy-text-secondary);
  margin-top: 8px;
}

/* Chart */
.chart-area {
  height: 180px;
}

.mini-chart {
  display: flex;
  height: 100%;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 5px 8px 24px 0;
  font-size: 11px;
  color: var(--ivy-text-muted);
}

.chart-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.line-chart {
  flex: 1;
}

.chart-dot {
  transition: r 0.2s;
  cursor: pointer;
}

.chart-dot:hover {
  r: 6;
}

.chart-x-axis {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--ivy-text-muted);
  padding-top: 4px;
}

/* Course table */
.course-code {
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  margin-right: 8px;
}

.course-name {
  color: var(--ivy-text-secondary);
  font-size: 13px;
}

.grade-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: var(--ivy-radius-sm);
  font-weight: 600;
  font-size: 13px;
  font-family: 'Poppins', sans-serif;
}

.grade--a { background: var(--ivy-success-light); color: var(--ivy-success); }
.grade--b { background: var(--ivy-primary-light); color: var(--ivy-primary); }
.grade--c { background: var(--ivy-warning-light); color: var(--ivy-warning); }
.grade--d { background: var(--ivy-danger-light); color: var(--ivy-danger); }

.rank-tag {
  font-size: 12px;
  color: var(--ivy-text-secondary);
  background: rgba(8, 145, 178, 0.06);
  padding: 2px 10px;
  border-radius: var(--ivy-radius-full);
}

@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .bento-gpa,
  .bento-credit,
  .bento-trend,
  .bento-courses {
    grid-column: 1;
  }
}
</style>