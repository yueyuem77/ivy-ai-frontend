<template>
  <div class="assignments-page layout-with-sidebar">
    <aside class="content-sidebar">
      <h3 class="sidebar-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        我的课程
      </h3>
      <ul class="course-list">
        <li class="course-item course-item--active">CS401 Machine Learning</li>
        <li class="course-item">ENG201 Academic Writing</li>
      </ul>
    </aside>
    <div class="main-area">
      <div class="action-bar">
        <button class="ivy-btn ivy-btn--primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          新建批改任务
        </button>
        <div class="filter-group">
          <select class="ivy-input filter-select">
            <option>全部状态</option>
            <option>待批改</option>
            <option>AI已评</option>
            <option>教师已审</option>
          </select>
          <div class="search-wrapper">
            <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="ivy-input search-input" placeholder="搜索学生姓名..." />
          </div>
        </div>
      </div>
      <div class="ivy-card table-card">
        <table class="ivy-table">
          <thead>
            <tr>
              <th>学生姓名</th>
              <th>提交时间</th>
              <th>批改状态</th>
              <th>AI 置信度</th>
              <th>最终得分</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in queue" :key="item.id" @click="$router.push(`/teacher/review/${item.id}`)">
              <td>
                <div class="student-cell">
                  <div class="student-avatar">{{ item.studentName.charAt(0) }}</div>
                  {{ item.studentName }}
                </div>
              </td>
              <td>{{ item.submittedAt }}</td>
              <td>
                <span v-if="item.gradingStatus === 'teacher_reviewed'" class="ivy-badge ivy-badge--green">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  教师已审
                </span>
                <span v-else-if="item.gradingStatus === 'ai_graded'" class="ivy-badge ivy-badge--blue">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
                  AI已评
                </span>
                <span v-else class="ivy-badge ivy-badge--grey">待批改</span>
              </td>
              <td>
                <span v-if="item.confidence" :class="['confidence', `confidence--${item.confidence.toLowerCase()}`]">{{ item.confidence }}</span>
                <span v-else class="text-muted">—</span>
              </td>
              <td>
                <span v-if="item.finalScore" class="score-value">{{ item.finalScore }}</span>
                <span v-else class="text-muted">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockGradingQueue } from '../../mocks/data'
const queue = mockGradingQueue
</script>

<style scoped>
.layout-with-sidebar {
  display: flex;
  height: 100%;
  margin: -24px;
  min-height: calc(100vh - 56px);
}

.content-sidebar {
  width: 240px;
  background: var(--ivy-surface-solid);
  backdrop-filter: blur(20px);
  border-right: 1px solid var(--ivy-border);
  padding: 20px 16px;
}

.sidebar-title {
  font-size: 11px;
  color: var(--ivy-text-muted);
  text-transform: uppercase;
  margin-bottom: 12px;
  letter-spacing: 0.06em;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.course-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.course-item {
  padding: 10px 14px;
  font-size: 14px;
  cursor: pointer;
  border-radius: var(--ivy-radius);
  margin-bottom: 4px;
  color: var(--ivy-text-secondary);
  transition: all var(--ivy-transition);
}

.course-item:hover {
  background: var(--ivy-surface-hover);
}

.course-item--active {
  background: var(--ivy-primary-light);
  color: var(--ivy-primary);
  border-left: 3px solid var(--ivy-primary);
  font-weight: 500;
  border-radius: 0 var(--ivy-radius) var(--ivy-radius) 0;
}

.main-area {
  flex: 1;
  padding: 24px;
  background: var(--ivy-bg);
  overflow-y: auto;
}

.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.filter-group {
  display: flex;
  gap: 12px;
  align-items: center;
}

.filter-select {
  width: 140px;
}

.search-wrapper {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ivy-text-muted);
  pointer-events: none;
}

.search-input {
  width: 200px;
  padding-left: 34px;
}

.table-card {
  padding: 0;
  overflow: hidden;
}

.student-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.student-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--ivy-primary), var(--ivy-secondary));
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ivy-badge {
  gap: 4px;
}

.confidence {
  font-size: 12px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
}

.confidence--high { color: var(--ivy-success); }
.confidence--medium { color: var(--ivy-warning); }
.confidence--low { color: var(--ivy-danger); }

.score-value {
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
}

.text-muted {
  color: var(--ivy-text-muted);
}

@media (max-width: 768px) {
  .content-sidebar { display: none; }
  .action-bar { flex-direction: column; gap: 12px; align-items: stretch; }
  .filter-group { flex-wrap: wrap; }
}
</style>