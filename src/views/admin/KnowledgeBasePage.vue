<template>
  <div class="kb-page layout-with-sidebar">
    <aside class="content-sidebar">
      <h3 class="sidebar-title">知识库分类</h3>
      <ul class="kb-list">
        <li class="kb-item kb-item--active">📚 课程大纲库</li>
        <li class="kb-item">📋 政策文件库</li>
        <li class="kb-item">📝 Rubric 库</li>
        <li class="kb-item">❓ FAQ 库</li>
      </ul>
      <div class="tabs">
        <div class="tab tab--active">文档管理</div>
        <div class="tab">QA 对管理</div>
      </div>
    </aside>
    <div class="main-area">
      <div class="action-bar">
        <div class="action-left">
          <button class="ivy-btn ivy-btn--primary">📤 上传文档</button>
        </div>
        <div class="filter-group">
          <select class="ivy-input filter-select">
            <option>全部状态</option>
            <option>已入库</option>
            <option>解析中</option>
            <option>解析失败</option>
          </select>
          <input type="text" class="ivy-input search-input" placeholder="搜索文件名..." />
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
                <td>{{ doc.fileName }}</td>
                <td>{{ doc.fileType.toUpperCase() }}</td>
                <td>
                  <span v-if="doc.parseStatus === 'indexed'" class="ivy-badge ivy-badge--green">✅ 已入库</span>
                  <span v-else-if="doc.parseStatus === 'parsing'" class="ivy-badge ivy-badge--blue">🔄 解析中</span>
                  <span v-else-if="doc.parseStatus === 'failed'" class="ivy-badge ivy-badge--red">❌ 解析失败</span>
                  <span v-else class="ivy-badge ivy-badge--grey">⏳ 待解析</span>
                </td>
                <td>{{ doc.chunkCount || '—' }}</td>
                <td>{{ doc.uploadTime }}</td>
                <td @click.stop>
                  <button class="btn-link">查看</button>
                  <button class="btn-link text-danger">删除</button>
                </td>
              </tr>
              <!-- Expanded Chunk View -->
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

function toggleRow(id: number) {
  if (expandedRow.value === id) expandedRow.value = null
  else expandedRow.value = id
}
</script>

<style scoped>
.layout-with-sidebar { display: flex; height: calc(100vh - 56px); margin: -24px; }
.content-sidebar { width: 220px; background: #fff; border-right: 1px solid var(--ivy-border); display: flex; flex-direction: column; }
.sidebar-title { font-size: 12px; color: var(--ivy-text-muted); text-transform: uppercase; margin: 16px 16px 8px; letter-spacing: 0.05em; }
.kb-list { list-style: none; padding: 0 8px; margin: 0; flex: 1; }
.kb-item { padding: 10px 12px; font-size: 14px; cursor: pointer; border-radius: var(--ivy-radius-sm); margin-bottom: 2px; color: var(--ivy-text-secondary); display: flex; align-items: center; gap: 8px; }
.kb-item:hover { background: var(--ivy-surface-hover); }
.kb-item--active { background: var(--ivy-primary-light); color: var(--ivy-primary); border-left: 3px solid var(--ivy-primary); font-weight: 500; border-radius: 0 var(--ivy-radius-sm) var(--ivy-radius-sm) 0; }
.tabs { display: flex; border-top: 1px solid var(--ivy-border); }
.tab { flex: 1; padding: 12px 0; text-align: center; font-size: 13px; cursor: pointer; color: var(--ivy-text-secondary); background: #fafafa; border-bottom: 2px solid transparent; }
.tab--active { background: #fff; color: var(--ivy-primary); border-bottom-color: var(--ivy-primary); font-weight: 500; }
.main-area { flex: 1; padding: 24px; background: var(--ivy-bg); overflow-y: auto; }
.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.filter-group { display: flex; gap: 12px; }
.filter-select { width: 140px; }
.search-input { width: 200px; }
.table-card { padding: 0; overflow: hidden; }
.btn-link { background: none; border: none; color: var(--ivy-primary); cursor: pointer; font-size: 13px; padding: 0 4px; margin-right: 8px; }
.btn-link:hover { text-decoration: underline; }
.text-danger { color: var(--ivy-danger); }

.expanded-row { background: #fafafa; }
.expanded-row:hover td { background: #fafafa !important; }
.chunk-container { padding: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.chunk-card { background: #fff; border: 1px solid var(--ivy-border); border-radius: 6px; padding: 12px; }
.chunk-head { display: flex; justify-content: space-between; margin-bottom: 8px; }
.chunk-title { font-size: 12px; font-weight: 600; color: var(--ivy-text-secondary); }
.chunk-body { font-size: 13px; color: var(--ivy-text); line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
</style>
