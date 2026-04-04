<template>
  <div class="comments-wrapper">
    <div class="giscus-tip">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
      <span>Nếu khung bình luận không khớp màu, hãy thử nhấn chuyển chế độ Sáng/Tối của website.</span>
    </div>

    <div class="giscus-container" :key="isDark">
      <component
        :is="'script'"
        src="https://giscus.app/client.js"
        data-repo="theadanielskocher/dang7rickroll.surge.sh"
        data-repo-id="R_kgDOM-m_JA"
        data-category="Announcements"
        data-category-id="DIC_kwDOM-m_JM4CslU8"
        data-mapping="pathname"
        data-strict="0"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="top"
        :data-theme="isDark ? 'dark' : 'light'"
        data-lang="vi"
        crossorigin="anonymous"
        async
      />
    </div>
  </div>
</template>

<script setup>
import { useData } from 'vitepress'
const { isDark } = useData()
</script>

<style scoped>
.comments-wrapper {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid var(--vp-c-divider);
}

.giscus-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  margin-bottom: 1rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.giscus-tip svg {
  color: var(--vp-c-brand);
  flex-shrink: 0;
}

/* Dark mode tinh chỉnh */
:deep(.dark) .giscus-tip {
  background-color: rgba(100, 108, 255, 0.05);
}
</style>