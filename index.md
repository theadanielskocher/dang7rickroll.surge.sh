---
layout: home
---

<script setup>
import { ref, computed } from 'vue'
import { data as posts } from './posts/post.data.mjs'
import Hero from './posts/Hero.vue'
import PostsCard from './posts/PostCard.vue'

const activeTag = ref('Tất cả')

const allTags = computed(() => {
  const tags = new Set(['Tất cả'])
  posts.forEach(post => {
    if (post.tags) {
      post.tags.forEach(t => tags.add(t))
    }
  })
  return Array.from(tags)
})

const filteredPosts = computed(() => {
  if (activeTag.value === 'Tất cả') return posts
  return posts.filter(post => post.tags && post.tags.includes(activeTag.value))
})
</script>

<Hero 
  name="dang7rickroll" 
  subtitle="Student at Danang University of Science and Technology" 
/>

<div class="blog-container">
  
  <div class="tag-filter-wrapper">
    <div class="tag-list">
      <button 
        v-for="tag in allTags" 
        :key="tag"
        @click="activeTag = tag"
        :class="['tag-btn', { active: activeTag === tag }, tag.toLowerCase()]"
      >
        {{ tag }}
        <span class="count">{{ tag === 'Tất cả' ? posts.length : posts.filter(p => p.tags?.includes(tag)).length }}</span>
      </button>
    </div>
  </div>

  <TransitionGroup name="list" tag="div" class="posts-grid-container">
    <PostsCard 
      v-for="post in filteredPosts" 
      :key="post.url" 
      v-bind="post" 
    />
  </TransitionGroup>

  <p v-if="filteredPosts.length === 0" class="no-posts">
    Chưa có bài viết nào trong mục này.
  </p>
</div>

<style scoped>
.blog-container {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px 4rem;
}

/* Thanh lọc Tag */
.tag-filter-wrapper {
  margin: 2rem 0;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 1.5rem;
}

.tag-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.tag-btn {
  padding: 6px 16px;
  border-radius: 20px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tag-btn:hover {
  border-color: var(--vp-c-brand);
  color: var(--vp-c-brand);
}

.tag-btn.active {
  background: var(--vp-c-brand);
  color: white;
  border-color: var(--vp-c-brand);
}

.tag-btn .count {
  font-size: 0.75rem;
  opacity: 0.7;
}

.posts-grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 24px;
  margin-top: 2rem;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.no-posts {
  text-align: center;
  color: var(--vp-c-text-3);
  margin-top: 4rem;
}

@media (max-width: 768px) {
  .blog-container { padding: 0 16px; }
  .tag-btn { font-size: 0.8rem; padding: 4px 12px; }
}
</style>