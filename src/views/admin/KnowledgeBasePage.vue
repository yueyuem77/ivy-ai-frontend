<template>
  <div class="kb-page layout-with-sidebar">
    <aside class="content-sidebar">
      <h3 class="sidebar-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        知识库分类
      </h3>
      <ul class="kb-list">
        <li :class="['kb-item', { 'kb-item--active': activeCategory === 'syllabus' }]" @click="activeCategory = 'syllabus'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          课程大纲库
        </li>
        <li :class="['kb-item', { 'kb-item--active': activeCategory === 'policy' }]" @click="activeCategory = 'policy'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          政策文件库
        </li>
        <li :class="['kb-item', { 'kb-item--active': activeCategory === 'rubric' }]" @click="activeCategory = 'rubric'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Rubric 库
        </li>
        <li :class="['kb-item', { 'kb-item--active': activeCategory === 'faq' }]" @click="activeCategory = 'faq'">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          FAQ 库
        </li>
      </ul>
      <div class="tabs">
        <div :class="['tab', { 'tab--active': activeTab === 'docs' }]" @click="activeTab = 'docs'">文档管理</div>
        <div :class="['tab', { 'tab--active': activeTab === 'qa' }]" @click="activeTab = 'qa'">QA 对管理</div>
      </div>
    </aside>
    <div class="main-area">
      <div class="action-bar">
        <div class="action-left">
          <button class="ivy-btn ivy-btn--primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            上传文档
          </button>
        </div>
        <div class="filter-group">
          <select class="ivy-input filter-select">
            <option>全部状态</option>
            <option>已入库</option>
            <option>解析中</option>
            <option>解析失败</option>
          </select>
          <div class="search-wrapper">
            <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" class="ivy-input search-input" placeholder="搜索文件名..." />
          </div>
        </div>
      </div>
      <div class="ivy-card table-card">
        <table class="ivy-table">
          <thead>
            <tr>
              <th>文件名</th>
              <th>类型</th>
              <th>状态</th>
              <th>分块数</th>
              <th>上传时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="doc in docs" :key="doc.id">
              <tr @click="toggleRow(doc.id)">
                <td>
                  <div class="file-cell">
                    <div class="file-icon" :class="`file-icon--${doc.fileType}`">
                      {{ doc.fileType.toUpperCase() }}
                    </div>
                    {{ doc.fileName }}
                  </div>
                </td>
                <td><span class="ivy-badge ivy-badge--blue">{{ doc.fileType.toUpperCase() }}</span></td>
                <td>
                  <span v-if="doc.parseStatus === 'indexed'" class="ivy-badge ivy-badge--green">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    已入库
                  </span>
                  <span v-else-if="doc.parseStatus === 'parsing'" class="ivy-badge ivy-badge--blue">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    解析中
                  </span>
                  <span v-else-if="doc.parseStatus === 'failed'" class="ivy-badge ivy-badge--red">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                    解析失败
                  </span>
                  <span v-else class="ivy-badge ivy-badge--grey">待解析</span>
                </td>
                <td>{{ doc.chunkCount || '—' }}</td>
                <td>{{ doc.uploadTime }}</td>
                <td @click.stop>
                  <button class="btn-link">查看</button>
                  <button class="btn-link text-danger">删除</button>
                </td>
              </tr>
              <tr v-if="expandedRow === doc.id && doc.chunks" class="expanded-row">
                <td colspan="6">
                  <div class="chunk-container">
                    <div v-for="(chunk, cIdx) in doc.chunks" :key="chunk.id" class="chunk-card">
                      <div class="chunk-head">
                        <span class="chunk-title">Chunk {{ cIdx + 1 }}/{{ doc.chunkCount }}</span>
                        <button class="btn-link">编辑</button>
                      </div>
                      <div class="chunk-body">{{ chunk.content }}</div>
                    </div>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockDocuments } from '../../mocks/data'
const docs = mockDocuments
const expandedRow = ref<number | null>(1)
const activeCategory = ref('syllabus')
const activeTab = ref('docs')

function toggleRow(id: number) {
  if (expandedRow.value === id) expandedRow.value = null
  else expandedRow.value = id
}
</script>

<style scoped>
.layout-with-sidebar {
  display: flex;
  height: calc(100vh - 56px);
  margin: -24px;
}

.content-sidebar {
  width: 220px;
  background: var(--ivy-surface-solid);
  backdrop-filter: blur(20px);
  border-right: 1px solid var(--ivy-border);
  display: flex;
  flex-direction: column;
}

.sidebar-title {
  font-size: 11px;
  color: var(--ivy-text-muted);
  text-transform: uppercase;
  margin: 16px 16px 8px;
  letter-spacing: 0.06em;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.kb-list {
  list-style: none;
  padding: 0 8px;
  margin: 0;
  flex: 1;
}

.kb-item {
  padding: 10px 12px;
  font-size: 14px;
  cursor: pointer;
  border-radius: var(--ivy-radius-sm);
  margin-bottom: 2px;
  color: var(--ivy-text-secondary);
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all var(--ivy-transition);
}

.kb-item:hover {
  background: var(--ivy-surface-hover);
}

.kb-item--active {
  background: var(--ivy-primary-light);
  color: var(--ivy-primary);
  border-left: 3px solid var(--ivy-primary);
  font-weight: 500;
  border-radius: 0 var(--ivy-radius-sm) var(--ivy-radius-sm) 0;
}

.tabs {
  display: flex;
  border-top: 1px solid var(--ivy-border);
}

.tab {
  flex: 1;
  padding: 12px 0;
  text-align: center;
  font-size: 13px;
  cursor: pointer;
  color: var(--ivy-text-secondary);
  background: var(--ivy-bg);
  border-bottom: 2px solid transparent;
  transition: all var(--ivy-transition);
}

.tab:hover {
  color: var(--ivy-primary);
}

.tab--active {
  background: var(--ivy-surface-solid);
  color: var(--ivy-primary);
  border-bottom-color: var(--ivy-primary);
  font-weight: 500;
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

.file-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.file-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--ivy-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
}

.file-icon--pdf { background: rgba(239, 68, 68, 0.1); color: #EF4444; }
.file-icon--docx { background: rgba(8, 145, 178, 0.1); color: #0891B2; }
.file-icon--pptx { background: rgba(245, 158, 11, 0.1); color: #F59E0B; }
.file-icon--txt { background: rgba(107, 114, 128, 0.1); color: #6B7280; }

.btn-link {
  background: none;
  border: none;
  color: var(--ivy-primary);
  cursor: pointer;
  font-size: 13px;
  padding: 0 4px;
  margin-right: 8px;
  transition: opacity var(--ivy-transition);
}

.btn-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.text-danger { color: var(--ivy-danger); }

.ivy-badge {
  gap: 4px;
}

.expanded-row {
  background: rgba(8, 145, 178, 0.02);
}

.expanded-row:hover td {
  background: rgba(8, 145, 178, 0.02) !important;
}

.chunk-container {
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.chunk-card {
  background: var(--ivy-surface-solid);
  border: 1px solid var(--ivy-border);
  border-radius: var(--ivy-radius);
  padding: 12px;
  transition: box-shadow var(--ivy-transition);
}

.chunk-card:hover {
  box-shadow: var(--ivy-shadow-sm);
}

.chunk-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.chunk-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--ivy-text-secondary);
  font-family: 'Poppins', sans-serif;
}

.chunk-body {
  font-size: 13px;
  color: var(--ivy-text);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .content-sidebar { display: none; }
  .action-bar { flex-direction: column; gap: 12px; align-items: stretch; }
  .filter-group { flex-wrap: wrap; }
}
</style>