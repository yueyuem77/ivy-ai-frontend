<template>
  <div class="chat-widget">
    <!-- FAB Button -->
    <button
      class="chat-fab"
      :class="{ 'chat-fab--open': isOpen }"
      @click="isOpen = !isOpen"
    >
      <span v-if="!isOpen">🌿</span>
      <span v-else>✕</span>
    </button>

    <!-- Mini Chat Panel -->
    <transition name="slide">
      <div v-if="isOpen" class="chat-panel">
        <div class="chat-panel__header">
          <span>🌿 Ivy 助手</span>
          <button class="chat-panel__expand" @click="goFullPage" title="全屏模式">⬜</button>
        </div>
        <div class="chat-panel__messages" ref="messagesRef">
          <div
            v-for="msg in messages"
            :key="msg.id"
            :class="['chat-msg', `chat-msg--${msg.role}`]"
          >
            <div class="chat-msg__bubble" v-html="renderMarkdown(msg.content)"></div>
            <div v-if="msg.sources?.length" class="chat-msg__sources">
              <span v-for="src in msg.sources" :key="src.title" class="chat-msg__source">
                📎 {{ src.title }}
              </span>
            </div>
          </div>
          <div v-if="typing" class="chat-msg chat-msg--assistant">
            <div class="chat-msg__bubble chat-msg__typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
        <div class="chat-panel__input">
          <input
            v-model="input"
            class="chat-input"
            placeholder="向 Ivy 提问..."
            @keydown.enter="sendMessage"
          />
          <button class="chat-send" @click="sendMessage" :disabled="!input.trim()">↑</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { mockChatSessions, type ChatMessage } from '../mocks/data'

const router = useRouter()
const isOpen = ref(false)
const input = ref('')
const typing = ref(false)
const messagesRef = ref<HTMLElement>()

// Use first session's messages as initial data
const messages = ref<ChatMessage[]>([...mockChatSessions[0].messages.slice(0, 2)])

// Mock responses map
const mockResponses: Record<string, { content: string; sources: { title: string; type: string }[] }> = {
  'default': {
    content: '抱歉，我暂时无法回答这个问题。你可以换个方式提问，或者点击右上角进入完整对话页面获取更多帮助。',
    sources: [],
  },
}

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/> (.*?)(<br>|$)/g, '<blockquote>$1</blockquote>')
}

async function sendMessage() {
  if (!input.value.trim()) return
  const userMsg: ChatMessage = {
    id: Date.now(),
    role: 'user',
    content: input.value,
    createdAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
  }
  messages.value.push(userMsg)
  input.value = ''
  await scrollToBottom()

  typing.value = true
  await new Promise(r => setTimeout(r, 1500))
  typing.value = false

  const resp = mockResponses['default']
  const aiMsg: ChatMessage = {
    id: Date.now() + 1,
    role: 'assistant',
    content: resp.content,
    sources: resp.sources,
    createdAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
  }
  messages.value.push(aiMsg)
  await scrollToBottom()
}

async function scrollToBottom() {
  await nextTick()
  if (messagesRef.value) {
    messagesRef.value.scrollTop = messagesRef.value.scrollHeight
  }
}

function goFullPage() {
  isOpen.value = false
  router.push('/student/chat')
}
</script>

<style scoped>
.chat-widget {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
}

.chat-fab {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--ivy-primary);
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(45, 107, 228, 0.35);
  transition: all 0.3s ease;
}

.chat-fab:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(45, 107, 228, 0.45);
}

.chat-fab--open {
  background: var(--ivy-text-secondary);
}

.chat-panel {
  position: absolute;
  bottom: 70px;
  right: 0;
  width: 380px;
  height: 500px;
  background: var(--ivy-surface);
  border-radius: var(--ivy-radius-lg);
  box-shadow: var(--ivy-shadow-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--ivy-border);
}

.chat-panel__header {
  background: var(--ivy-primary);
  color: #fff;
  padding: 14px 16px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-panel__expand {
  background: none;
  border: none;
  color: rgba(255,255,255,0.8);
  cursor: pointer;
  font-size: 14px;
  padding: 2px 6px;
  border-radius: 4px;
  transition: background 0.2s;
}

.chat-panel__expand:hover {
  background: rgba(255,255,255,0.2);
}

.chat-panel__messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-msg {
  display: flex;
  flex-direction: column;
  max-width: 85%;
}

.chat-msg--user {
  align-self: flex-end;
}

.chat-msg--assistant {
  align-self: flex-start;
}

.chat-msg__bubble {
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
}

.chat-msg--user .chat-msg__bubble {
  background: var(--ivy-primary-light);
  color: var(--ivy-text);
  border-bottom-right-radius: 4px;
}

.chat-msg--assistant .chat-msg__bubble {
  background: #fff;
  border: 1px solid var(--ivy-border);
  color: var(--ivy-text);
  border-bottom-left-radius: 4px;
}

.chat-msg__sources {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 6px;
}

.chat-msg__source {
  font-size: 11px;
  color: var(--ivy-primary);
  background: var(--ivy-primary-light);
  padding: 2px 8px;
  border-radius: var(--ivy-radius-full);
}

.chat-msg__typing span {
  display: inline-block;
  width: 6px;
  height: 6px;
  background: var(--ivy-text-muted);
  border-radius: 50%;
  margin: 0 2px;
  animation: bounce 1.4s infinite both;
}

.chat-msg__typing span:nth-child(2) { animation-delay: 0.2s; }
.chat-msg__typing span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
}

.chat-panel__input {
  padding: 12px;
  background: var(--ivy-bg);
  display: flex;
  gap: 8px;
  border-top: 1px solid var(--ivy-border);
}

.chat-input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid var(--ivy-border);
  border-radius: var(--ivy-radius-full);
  font-size: 14px;
  outline: none;
  background: #fff;
  font-family: 'Inter', sans-serif;
}

.chat-input:focus {
  border-color: var(--ivy-primary);
}

.chat-send {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--ivy-primary);
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.chat-send:hover {
  background: var(--ivy-primary-hover);
}

.chat-send:disabled {
  background: var(--ivy-text-muted);
  cursor: not-allowed;
}

/* Slide transition */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>
