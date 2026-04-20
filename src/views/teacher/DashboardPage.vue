<template>
  <div class="teacher-dashboard">
    <div class="top-actions">
      <select class="ivy-input course-select">
        <option>CS401 Machine Learning</option>
        <option>ENG201 Academic Writing</option>
      </select>
    </div>
    <div class="bento-grid">
      <div class="metric-row">
        <div class="metric-card ivy-card">
          <div class="metric-label">班级均分</div>
          <div class="metric-value blue-text">{{ stats.classAverage }}</div>
          <div class="metric-sub">较上次 ↑1.2</div>
        </div>
        <div class="metric-card ivy-card">
          <div class="metric-label">及格率</div>
          <div class="metric-value green-text">{{ stats.passRate }}%</div>
          <div class="metric-sub">39/41人</div>
        </div>
        <div class="metric-card ivy-card">
          <div class="metric-label">提交率</div>
          <div class="metric-value blue-text">{{ stats.submissionRate }}%</div>
          <div class="metric-sub">36/41人</div>
        </div>
        <div class="metric-card ivy-card">
          <div class="metric-label">AI助手使用率</div>
          <div class="metric-value blue-text">{{ stats.aiUsageRate }}%</div>
          <div class="metric-sub">本周活跃</div>
        </div>
      </div>
      <div class="chart-row">
        <div class="ivy-card"><h3 class="card-title">成绩分布</h3><p class="placeholder">📊 柱形图 - 成绩区间人数分布</p></div>
        <div class="ivy-card"><h3 class="card-title">均分趋势</h3><p class="placeholder">📈 折线图 - 历次作业均分与中位数</p></div>
      </div>
      <div class="bottom-row">
        <div class="ivy-card risk-card">
          <h3 class="card-title">⚠️ 风险预警学生</h3>
          <table class="ivy-table">
            <tbody>
              <tr v-for="stu in stats.riskStudents" :key="stu.name" :class="'row-'+stu.level">
                <td>{{ stu.name }}</td>
                <td>{{ stu.grade }}</td>
                <td>{{ stu.reason }}</td>
                <td>
                  <span v-if="stu.level === 'high'" class="ivy-badge ivy-badge--red">🔴 高风险</span>
                  <span v-else class="ivy-badge ivy-badge--orange">🟡 中风险</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="ivy-card"><h3 class="card-title">Rubric 维度均分</h3><p class="placeholder">🕸️ 雷达图 - 班级维度的强弱项</p></div>
        <div class="ivy-card ai-eff">
          <h3 class="card-title">AI 批改效率</h3>
          <div class="eff-grid">
            <div class="eff-item">
              <span class="eff-label">采纳率</span>
              <span class="eff-val">{{ stats.aiEfficiency.acceptRate }}% <span class="trend up">↑</span></span>
            </div>
            <div class="eff-item">
              <span class="eff-label">修改幅度</span>
              <span class="eff-val">{{ stats.aiEfficiency.avgModification }}分 <span class="trend up">↓</span></span>
            </div>
            <div class="eff-item">
              <span class="eff-label">审阅耗时</span>
              <span class="eff-val">{{ stats.aiEfficiency.reviewTime }}min <span class="trend up">↓</span></span>
            </div>
            <div class="eff-item">
              <span class="eff-label">RMSE</span>
              <span class="eff-val">{{ stats.aiEfficiency.rmse }} <span class="trend neutral">→</span></span>
            </div>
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
.top-actions { display: flex; justify-content: flex-end; margin-bottom: 20px; }
.course-select { width: 240px; }
.metric-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 20px; }
.metric-card { border-left: 3px solid var(--ivy-primary); display: flex; flex-direction: column; justify-content: center; }
.metric-label { font-size: 13px; color: var(--ivy-text-secondary); margin-bottom: 4px; }
.metric-value { font-size: 32px; font-weight: 700; font-family: 'Outfit'; margin-bottom: 4px; }
.blue-text { color: var(--ivy-primary); }
.green-text { color: var(--ivy-success); }
.metric-sub { font-size: 12px; color: var(--ivy-text-muted); }
.chart-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
.bottom-row { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 20px; }
.card-title { font-size: 15px; color: var(--ivy-text-secondary); margin-bottom: 16px; font-weight: 600; }
.placeholder { color: var(--ivy-text-muted); font-size: 13px; display: flex; align-items: center; justify-content: center; height: 120px; background: var(--ivy-bg); border-radius: 8px; }
.risk-card { padding: 0; overflow: hidden; }
.risk-card .card-title { padding: 20px 20px 10px; margin: 0; }
.row-high { background: #FFF5F5; }
.row-high:hover { background: #FFEBEB !important; }
.row-medium { background: #FFFAEC; }
.row-medium:hover { background: #FFF4D6 !important; }
.eff-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.eff-item { display: flex; flex-direction: column; }
.eff-label { font-size: 12px; color: var(--ivy-text-secondary); }
.eff-val { font-size: 18px; font-weight: 600; font-family: 'Outfit'; display: flex; align-items: center; gap: 4px; }
.trend.up { color: var(--ivy-success); font-size: 14px; margin-left: 4px; }
.trend.neutral { color: var(--ivy-text-muted); font-size: 14px; margin-left: 4px; }
</style>
