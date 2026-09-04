<template>
  <Layout>
    <template #doc-before>
      <div class="custom-page-header" v-if="frontmatter.title || (frontmatter.date && !frontmatter.hideDate)">
        <h1 class="title" v-if="frontmatter.title">{{ frontmatter.title }} <span v-if="isNew" class="new-badge">MỚI</span></h1>
        <p class="date" style = "text-align:right; "v-if="frontmatter.date && !frontmatter.hideDate">
          <span>Ngày đăng: {{ formatDate(frontmatter.date) }}</span></p>
      </div>
    </template>
    <template #doc-after>
    <!-- phần đánh giá (like/dislike) -->
    <div class="comment-wrapper">
      <Giscus v-if="frontmatter.comments !== false" />
    </div>
  </template>
  </Layout>
</template>


<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import Giscus from './components/Giscus.vue'
import { computed } from 'vue'
import { nextTick, provide } from 'vue'

const Layout = DefaultTheme.Layout
const { frontmatter } = useData()

import { watch } from 'vue'

const { isDark } = useData()

// Theo dõi sự thay đổi của isDark
watch(isDark, (dark) => {
  const theme = dark ? 'dark' : 'light'
  
  // Tìm iframe của Giscus và gửi lệnh đổi theme
  const iframe = document.querySelector('iframe.giscus-frame')
  if (iframe) {
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme } } },
      'https://giscus.app'
    )
  }
})

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

const isNew = computed(() => {
  if (!frontmatter.value.date) return false
  const now = new Date()
  const postDate = new Date(frontmatter.value.date)
  const diffInDays = (now - postDate) / (1000 * 60 * 60 * 24)
  return diffInDays <= 7
})

</script>

<style scoped>

.custom-page-header {
  margin-bottom: 2rem;
  margin-bottom: 2.5rem;
}
.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  line-height: 1.2;
}
.date {
  color: #808080;
  font-size: 0.95rem;
  margin-top: -0.5rem;
}
.new-badge {
  display: inline-block;
  margin-left: 0.5em;
  background-color: #ff6f00;
  color: white;
  font-size: 0.75rem;
  padding: 0.2em 0.5em;
  border-radius: 4px;
  font-weight: 600;
  vertical-align: middle;
}



</style>
