<template>
  <div class="teacher-dashboard">
    <div class="top-actions">
      <h1 class="page-title">学情看板</h1>
      <select class="ivy-input course-select">
        <option>CS401 Machine Learning</option>
        <option>ENG201 Academic Writing</option>
      </select>
    </div>
    <div class="metric-row">
      <div class="metric-card ivy-card">
        <div class="metric-icon metric-icon--primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        </div>
        <div class="metric-info">
          <div class="metric-label">班级均分</div>
          <div class="metric-value metric-value--primary">{{ stats.classAverage }}</div>
          <div class="metric-sub">较上次 <span class="trend-up">+1.2</span></div>
        </div>
      </div>
      <div class="metric-card ivy-card">
        <div class="metric-icon metric-icon--success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <div class="metric-info">
          <div class="metric-label">及格率</div>
          <div class="metric-value metric-value--success">{{ stats.passRate }}%</div>
          <div class="metric-sub">39/41人</div>
        </div>
      </div>
      <div class="metric-card ivy-card">
        <div class="metric-icon metric-icon--primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <div class="metric-info">
          <div class="metric-label">提交率</div>
          <div class="metric-value metric-value--primary">{{ stats.submissionRate }}%</div>
          <div class="metric-sub">36/41人</div>
        </div>
      </div>
      <div class="metric-card ivy-card">
        <div class="metric-icon metric-icon--secondary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
        </div>
        <div class="metric-info">
          <div class="metric-label">AI助手使用率</div>
          <div class="metric-value metric-value--secondary">{{ stats.aiUsageRate }}%</div>
          <div class="metric-sub">本周活跃</div>
        </div>
      </div>
    </div>
    <div class="chart-row">
      <div class="ivy-card"><h3 class="card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="17" y="4" width="4" height="17" rx="1"/></svg>
        成绩分布
      </h3><p class="placeholder">柱形图 — 成绩区间人数分布</p></div>
      <div class="ivy-card"><h3 class="card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
        均分趋势
      </h3><p class="placeholder">折线图 — 历次作业均分与中位数</p></div>
    </div>
    <div class="bottom-row">
      <div class="ivy-card risk-card">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          风险预警学生
        </h3>
        <table class="ivy-table">
          <tbody>
            <tr v-for="stu in stats.riskStudents" :key="stu.name" :class="'row-'+stu.level">
              <td>{{ stu.name }}</td>
              <td><span class="font-mono">{{ stu.grade }}</span></td>
              <td>{{ stu.reason }}</td>
              <td>
                <span v-if="stu.level === 'high'" class="ivy-badge ivy-badge--red">高风险</span>
                <span v-else class="ivy-badge ivy-badge--orange">中风险</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="ivy-card"><h3 class="card-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>
        Rubric 维度均分
      </h3><p class="placeholder">雷达图 — 班级维度的强弱项</p></div>
      <div class="ivy-card ai-eff">
        <h3 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          AI 批改效率
        </h3>
        <div class="eff-grid">
          <div class="eff-item">
            <span class="eff-label">采纳率</span>
            <span class="eff-val">{{ stats.aiEfficiency.acceptRate }}% <span class="trend trend--up">+</span></span>
          </div>
          <div class="eff-item">
            <span class="eff-label">修改幅度</span>
            <span class="eff-val">{{ stats.aiEfficiency.avgModification }}分 <span class="trend trend--down">-</span></span>
          </div>
          <div class="eff-item">
            <span class="eff-label">审阅耗时</span>
            <span class="eff-val">{{ stats.aiEfficiency.reviewTime }}min <span class="trend trend--down">-</span></span>
          </div>
          <div class="eff-item">
            <span class="eff-label">RMSE</span>
            <span class="eff-val">{{ stats.aiEfficiency.rmse }} <span class="trend trend--neutral">=</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockTeacherStats } from '../../mocks/data'
const stats = mockTeacherStats
</script>

<style scoped>
.top-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  font-size: 24px;
  color: var(--ivy-text);
  margin: 0;
}

.course-select {
  width: 240px;
}

.metric-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.metric-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  border-left: 3px solid var(--ivy-primary);
}

.metric-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--ivy-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.metric-icon--primary { background: var(--ivy-primary-light); color: var(--ivy-primary); }
.metric-icon--success { background: var(--ivy-success-light); color: var(--ivy-success); }
.metric-icon--secondary { background: var(--ivy-secondary-light); color: var(--ivy-secondary); }

.metric-info {
  display: flex;
  flex-direction: column;
}

.metric-label {
  font-size: 13px;
  color: var(--ivy-text-secondary);
  margin-bottom: 2px;
}

.metric-value {
  font-size: 28px;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  line-height: 1.2;
}

.metric-value--primary { color: var(--ivy-primary); }
.metric-value--success { color: var(--ivy-success); }
.metric-value--secondary { color: #06B6D4; }

.metric-sub {
  font-size: 12px;
  color: var(--ivy-text-muted);
  margin-top: 2px;
}

.trend-up { color: var(--ivy-success); font-weight: 600; }

.chart-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.bottom-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 20px;
}

.card-title {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  margin-bottom: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-title svg {
  color: var(--ivy-primary);
}

.placeholder {
  color: var(--ivy-text-muted);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 120px;
  background: rgba(8, 145, 178, 0.04);
  border-radius: var(--ivy-radius);
  border: 1px dashed var(--ivy-border);
}

.risk-card {
  padding: 0;
  overflow: hidden;
}

.risk-card .card-title {
  padding: 20px 20px 10px;
  margin: 0;
}

.row-high { background: rgba(239, 68, 68, 0.04); }
.row-high:hover { background: rgba(239, 68, 68, 0.08) !important; }
.row-medium { background: rgba(245, 158, 11, 0.04); }
.row-medium:hover { background: rgba(245, 158, 11, 0.08) !important; }

.font-mono {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

.eff-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.eff-item {
  display: flex;
  flex-direction: column;
}

.eff-label {
  font-size: 12px;
  color: var(--ivy-text-secondary);
}

.eff-val {
  font-size: 18px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend--up { color: var(--ivy-success); font-size: 14px; }
.trend--down { color: var(--ivy-primary); font-size: 14px; }
.trend--neutral { color: var(--ivy-text-muted); font-size: 14px; }

@media (max-width: 1024px) {
  .metric-row { grid-template-columns: repeat(2, 1fr); }
  .bottom-row { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .metric-row { grid-template-columns: 1fr; }
  .chart-row { grid-template-columns: 1fr; }
}
</style>