<template>
  <div class="chat-page">
    <!-- Session Sidebar -->
    <aside class="chat-sidebar">
      <div class="chat-sidebar__header">
        <h3>对话历史</h3>
        <button class="ivy-btn ivy-btn--primary ivy-btn--sm" @click="newSession">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          新建
        </button>
      </div>
      <div class="chat-sidebar__list">
        <div
          v-for="session in sessions"
          :key="session.id"
          :class="['session-item', { 'session-item--active': activeSessionId === session.id }]"
          @click="activeSessionId = session.id"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <div class="session-item__info">
            <span class="session-item__title">{{ session.title }}</span>
            <span class="session-item__time">{{ session.createdAt }}</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Chat Main -->
    <div class="chat-main">
      <div class="chat-messages" ref="messagesRef">
        <div v-if="!activeMessages.length" class="chat-empty">
          <div class="chat-empty__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h2>你好，我是 Ivy</h2>
          <p>你的 AI 校园助手。可以问我课程政策、成绩查询、Office Hour 预约等问题。</p>
          <div class="chat-empty__suggestions">
            <button v-for="q in suggestions" :key="q" class="suggestion-chip" @click="quickAsk(q)">{{ q }}</button>
          </div>
        </div>
        <div
          v-for="msg in activeMessages"
          :key="msg.id"
          :class="['msg', `msg--${msg.role}`]"
        >
          <div class="msg__avatar">
            <svg v-if="msg.role === 'assistant'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="msg__body">
            <div class="msg__content" v-html="renderMarkdown(msg.content)"></div>
            <div v-if="msg.sources?.length" class="msg__sources">
              <span v-for="src in msg.sources" :key="src.title" class="msg__source">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                {{ src.title }}
              </span>
            </div>
          </div>
        </div>
        <div v-if="typing" class="msg msg--assistant">
          <div class="msg__avatar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </div>
          <div class="msg__body">
            <div class="msg__content msg__typing"><span></span><span></span><span></span></div>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="chat-input-area">
        <div class="chat-input-wrapper">
          <input
            v-model="input"
            class="chat-input-field"
            placeholder="向 Ivy 提问..."
            @keydown.enter="sendMessage"
          />
          <button class="chat-input-send" @click="sendMessage" :disabled="!input.trim()" aria-label="发送">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
          </button>
        </div>
        <p class="chat-disclaimer">Ivy 基于 AI 生成回复，建议关键信息以官方渠道确认。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { mockChatSessions, type ChatMessage, type ChatSession } from '../../mocks/data'

const sessions = ref<ChatSession[]>([...mockChatSessions])
const activeSessionId = ref(sessions.value[0]?.id || 1)
const input = ref('')
const typing = ref(false)
const messagesRef = ref<HTMLElement>()

const suggestions = [
  'CS401 期末考试占多少分？',
  '我还差多少学分毕业？',
  '帮我预约 Office Hour',
  '如何申请延期交作业？',
]

const activeMessages = computed(() => {
  const s = sessions.value.find(s => s.id === activeSessionId.value)
  return s?.messages || []
})

function renderMarkdown(text: string): string {
  let html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
  if (html.includes('|')) {
    html = html.replace(
      /\|(.+)\|\n?\|[-| ]+\|\n?((?:\|.+\|\n?)+)/g,
      (_, header, body) => {
        const headers = header.split('|').filter(Boolean).map((h: string) => `<th>${h.trim()}</th>`).join('')
        const rows = body.trim().split('\n').map((row: string) => {
          const cells = row.split('|').filter(Boolean).map((c: string) => `<td>${c.trim()}</td>`).join('')
          return `<tr>${cells}</tr>`
        }).join('')
        return `<table class="md-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`
      }
    )
  }
  return `<p>${html}</p>`
}

function newSession() {
  const newId = Date.now()
  sessions.value.unshift({
    id: newId,
    title: '新对话',
    createdAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    messages: [],
  })
  activeSessionId.value = newId
}

function quickAsk(q: string) {
  input.value = q
  sendMessage()
}

async function sendMessage() {
  if (!input.value.trim()) return
  const session = sessions.value.find(s => s.id === activeSessionId.value)
  if (!session) return

  const userMsg: ChatMessage = {
    id: Date.now(),
    role: 'user',
    content: input.value,
    createdAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
  }
  session.messages.push(userMsg)
  if (session.title === '新对话') {
    session.title = input.value.slice(0, 20) + (input.value.length > 20 ? '...' : '')
  }
  input.value = ''
  await scrollToBottom()

  typing.value = true
  await new Promise(r => setTimeout(r, 1500))
  typing.value = false

  const aiMsg: ChatMessage = {
    id: Date.now() + 1,
    role: 'assistant',
    content: '感谢你的提问！这是一个 Mock 回复。在完整版本中，Ivy 会根据课程知识库和你的个人数据给出精准答复。\n\n如需更多帮助，请尝试以下操作：\n- 查询课程政策\n- 预约 Office Hour\n- 查看成绩分析',
    sources: [{ title: '知识库检索结果', type: 'faq' }],
    createdAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
  }
  session.messages.push(aiMsg)
  await scrollToBottom()
}

async function scrollToBottom() {
  await nextTick()
  if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
}
</script>

<style scoped>
.chat-page {
  display: flex;
  height: calc(100vh - var(--ivy-topbar-height) - 48px);
  margin: -24px;
  background: var(--ivy-surface-solid);
}

.chat-sidebar {
  width: 260px;
  border-right: 1px solid var(--ivy-border);
  display: flex;
  flex-direction: column;
  background: var(--ivy-bg);
}

.chat-sidebar__header {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--ivy-border);
}

.chat-sidebar__header h3 {
  font-size: 14px;
  color: var(--ivy-text-secondary);
  font-weight: 600;
}

.chat-sidebar__list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--ivy-radius);
  cursor: pointer;
  margin-bottom: 2px;
  transition: background 0.15s;
  color: var(--ivy-text-secondary);
}

.session-item:hover {
  background: var(--ivy-surface-hover);
}

.session-item--active {
  background: var(--ivy-primary-light);
  color: var(--ivy-primary);
}

.session-item__info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.session-item__title {
  font-size: 14px;
  font-weight: 500;
  color: var(--ivy-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.session-item__time {
  font-size: 11px;
  color: var(--ivy-text-muted);
}

/* Chat Main */
.chat-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--ivy-text-secondary);
}

.chat-empty__icon {
  margin-bottom: 16px;
}

.chat-empty h2 {
  font-size: 24px;
  color: var(--ivy-text);
  margin-bottom: 8px;
}

.chat-empty p {
  max-width: 400px;
  margin-bottom: 24px;
}

.chat-empty__suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.suggestion-chip {
  padding: 8px 16px;
  border: 1px solid var(--ivy-border);
  border-radius: var(--ivy-radius-full);
  background: var(--ivy-surface-solid);
  font-size: 13px;
  cursor: pointer;
  color: var(--ivy-text);
  transition: all 0.2s;
}

.suggestion-chip:hover {
  border-color: var(--ivy-primary);
  color: var(--ivy-primary);
  background: var(--ivy-primary-light);
}

.msg {
  display: flex;
  gap: 12px;
  max-width: 720px;
}

.msg--user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.msg__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--ivy-bg);
}

.msg__body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.msg__content {
  padding: 12px 16px;
  border-radius: var(--ivy-radius-lg);
  font-size: 14px;
  line-height: 1.7;
}

.msg--user .msg__content {
  background: var(--ivy-primary);
  color: #fff;
  border-bottom-right-radius: 4px;
}

.msg--assistant .msg__content {
  background: var(--ivy-surface);
  backdrop-filter: blur(10px);
  color: var(--ivy-text);
  border: 1px solid var(--ivy-border);
  border-bottom-left-radius: 4px;
}

.msg__content :deep(strong) {
  font-weight: 600;
}

.msg__content :deep(.md-table) {
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0;
  font-size: 13px;
}

.msg__content :deep(.md-table th),
.msg__content :deep(.md-table td) {
  padding: 6px 12px;
  border: 1px solid var(--ivy-border);
  text-align: left;
}

.msg__content :deep(.md-table th) {
  background: var(--ivy-surface-hover);
  font-weight: 600;
}

.msg__sources {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.msg__source {
  font-size: 11px;
  color: var(--ivy-primary);
  background: var(--ivy-primary-light);
  padding: 3px 10px;
  border-radius: var(--ivy-radius-full);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.msg__typing span {
  display: inline-block;
  width: 7px;
  height: 7px;
  background: var(--ivy-text-muted);
  border-radius: 50%;
  margin: 0 2px;
  animation: tbounce 1.4s infinite both;
}
.msg__typing span:nth-child(2) { animation-delay: 0.2s; }
.msg__typing span:nth-child(3) { animation-delay: 0.4s; }

@keyframes tbounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-8px); }
}

/* Input Area */
.chat-input-area {
  padding: 16px 32px 12px;
  border-top: 1px solid var(--ivy-border);
  background: var(--ivy-surface-solid);
}

.chat-input-wrapper {
  display: flex;
  gap: 8px;
  align-items: center;
  background: var(--ivy-bg);
  border: 1px solid var(--ivy-border);
  border-radius: var(--ivy-radius-full);
  padding: 4px 4px 4px 20px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.chat-input-wrapper:focus-within {
  border-color: var(--ivy-primary);
  box-shadow: 0 0 0 3px rgba(8, 145, 178, 0.1);
}

.chat-input-field {
  flex: 1;
  border: none;
  background: none;
  outline: none;
  font-size: 14px;
  font-family: 'Open Sans', sans-serif;
  color: var(--ivy-text);
}

.chat-input-field::placeholder {
  color: var(--ivy-text-muted);
}

.chat-input-send {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--ivy-primary);
  color: #fff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.chat-input-send:hover { background: var(--ivy-primary-hover); }
.chat-input-send:disabled { background: var(--ivy-text-muted); cursor: not-allowed; }

.chat-disclaimer {
  text-align: center;
  font-size: 11px;
  color: var(--ivy-text-muted);
  margin-top: 8px;
}

@media (max-width: 768px) {
  .chat-sidebar { display: none; }
}
</style>