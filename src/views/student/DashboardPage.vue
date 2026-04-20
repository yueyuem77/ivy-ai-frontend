<template>
  <div class="dashboard">
    <div class="bento-grid">
      <!-- GPA Card (large) -->
      <div class="ivy-card ivy-card--accent-left bento-gpa">
        <h3 class="card-title">GPA 概览</h3>
        <div class="gpa-numbers">
          <div class="gpa-item">
            <span class="gpa-label">本学期</span>
            <span class="gpa-value">{{ student?.semesterGpa }}</span>
          </div>
          <div class="gpa-divider"></div>
          <div class="gpa-item">
            <span class="gpa-label">累计</span>
            <span class="gpa-value">{{ student?.cumulativeGpa }}</span>
          </div>
          <div class="gpa-trend gpa-trend--down">
            ↓ {{ (student?.cumulativeGpa! - student?.semesterGpa!).toFixed(2) }}
          </div>
        </div>
      </div>

      <!-- Credit Progress -->
      <div class="ivy-card bento-credit">
        <h3 class="card-title">学分进度</h3>
        <div class="credit-ring-wrapper">
          <svg class="credit-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#E5E7EB" stroke-width="10" />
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
                <stop offset="0%" stop-color="#2D6BE4" />
                <stop offset="100%" stop-color="#27AE60" />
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
        <h3 class="card-title">GPA 趋势</h3>
        <div class="chart-area">
          <div class="mini-chart">
            <div class="chart-y-axis">
              <span>4.0</span><span>3.5</span><span>3.0</span>
            </div>
            <div class="chart-body">
              <svg viewBox="0 0 300 150" class="line-chart">
                <polyline
                  :points="gpaChartPoints"
                  fill="none"
                  stroke="#2D6BE4"
                  stroke-width="2.5"
                  stroke-linejoin="round"
                />
                <circle
                  v-for="(pt, i) in gpaPoints" :key="i"
                  :cx="pt.x" :cy="pt.y" r="4"
                  fill="#2D6BE4"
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

      <!-- Course List (large) -->
      <div class="ivy-card bento-courses">
        <h3 class="card-title">本学期课程</h3>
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
  font-size: 15px;
  color: var(--ivy-text-secondary);
  font-weight: 600;
  margin-bottom: 16px;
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
  font-family: 'Outfit', sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: var(--ivy-primary);
}

.gpa-divider {
  width: 1px;
  height: 48px;
  background: var(--ivy-border);
}

.gpa-trend {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: var(--ivy-radius-full);
}

.gpa-trend--down {
  color: var(--ivy-danger);
  background: #FFEBEE;
}

.gpa-trend--up {
  color: var(--ivy-success);
  background: var(--ivy-secondary-light);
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
  font-family: 'Outfit', sans-serif;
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
  padding: 2px 8px;
  border-radius: var(--ivy-radius-sm);
  font-weight: 600;
  font-size: 13px;
}

.grade--a { background: var(--ivy-secondary-light); color: var(--ivy-success); }
.grade--b { background: var(--ivy-primary-light); color: var(--ivy-primary); }
.grade--c { background: #FFF3E0; color: var(--ivy-warning); }
.grade--d { background: #FFEBEE; color: var(--ivy-danger); }

.rank-tag {
  font-size: 12px;
  color: var(--ivy-text-secondary);
  background: var(--ivy-bg);
  padding: 2px 8px;
  border-radius: var(--ivy-radius-full);
}
</style>
