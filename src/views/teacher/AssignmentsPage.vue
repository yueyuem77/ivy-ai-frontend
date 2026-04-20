<template>
  <div class="assignments-page layout-with-sidebar">
    <aside class="content-sidebar">
      <h3 class="sidebar-title">我的课程</h3>
      <ul class="course-list">
        <li class="course-item course-item--active">CS401 Machine Learning</li>
        <li class="course-item">ENG201 Academic Writing</li>
      </ul>
    </aside>
    <div class="main-area">
      <div class="action-bar">
        <button class="ivy-btn ivy-btn--primary">＋ 新建批改任务</button>
        <div class="filter-group">
          <select class="ivy-input filter-select">
            <option>全部状态</option>
            <option>待批改</option>
            <option>AI已评</option>
            <option>教师已审</option>
          </select>
          <input type="text" class="ivy-input search-input" placeholder="搜索学生姓名..." />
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
              <td>{{ item.studentName }}</td>
              <td>{{ item.submittedAt }}</td>
              <td>
                <span v-if="item.gradingStatus === 'teacher_reviewed'" class="ivy-badge ivy-badge--green">🟢 教师已审</span>
                <span v-else-if="item.gradingStatus === 'ai_graded'" class="ivy-badge ivy-badge--blue">🔵 AI已评</span>
                <span v-else class="ivy-badge ivy-badge--grey">⚪ 待批改</span>
              </td>
              <td>
                <span v-if="item.confidence">{{ item.confidence }}</span>
                <span v-else>—</span>
              </td>
              <td>{{ item.finalScore || '—' }}</td>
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
.layout-with-sidebar { display: flex; height: 100%; margin: -24px; min-height: calc(100vh - 56px); }
.content-sidebar { width: 240px; background: #fff; border-right: 1px solid var(--ivy-border); padding: 16px; }
.sidebar-title { font-size: 12px; color: var(--ivy-text-muted); text-transform: uppercase; margin-bottom: 12px; letter-spacing: 0.05em; }
.course-list { list-style: none; padding: 0; margin: 0; }
.course-item { padding: 8px 12px; font-size: 14px; cursor: pointer; border-radius: var(--ivy-radius-sm); margin-bottom: 4px; color: var(--ivy-text-secondary); }
.course-item:hover { background: var(--ivy-surface-hover); }
.course-item--active { background: var(--ivy-primary-light); color: var(--ivy-primary); border-left: 3px solid var(--ivy-primary); font-weight: 500; }
.main-area { flex: 1; padding: 24px; background: var(--ivy-bg); }
.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.filter-group { display: flex; gap: 12px; }
.filter-select { width: 140px; }
.search-input { width: 200px; }
.table-card { padding: 0; overflow: hidden; }
</style>
