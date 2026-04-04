<script setup>
defineProps(['title', 'date', 'href', 'excerpt', 'image', 'tags'])
</script>

<template>
  <a :href="href" class="post-card">
    <div v-if="image" class="card-image">
      <img :src="image" alt="post thumbnail" />
    </div>
    <div class="card-content">
      <div class="content-top">
        <h3 class="card-title">{{ title }}</h3>
        <p class="card-excerpt">{{ excerpt }}</p>
      </div>
      <div class="card-footer">
        <span class="card-date">{{ date }}</span>
      </div>
      <div class="tag-container">
        <span v-for="tag in tags" :key="tag" :class="['tag-badge', tag.toLowerCase()]">
          {{ tag }}
        </span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.post-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
  transition: all 0.3s ease;
  text-decoration: none !important;
}

.post-card:hover {
  transform: translateY(-5px);
  border-color: var(--vp-c-brand);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.card-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-content {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1; /* Đẩy footer xuống đáy card */
}

.card-title {
  margin: 0 0 0.75rem 0;
  font-size: 1.15rem;
  line-height: 1.4;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.card-excerpt {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
  /* Giới hạn 3 dòng text để card không bị quá dài */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1rem;
}

.card-footer {
  border-top: 1px solid var(--vp-c-divider-light);
  padding-top: 0.75rem;
}

.card-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: var(--vp-c-brand);
}

.tag-container {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.tag-badge {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 12px;
  text-transform: uppercase;
  font-weight: bold;
  letter-spacing: 0.5px;
}
/* Màu sắc riêng cho từng loại tag */
.tag-badge.cp { background: #e1f5fe; color: #01579b; border: 1px solid #01579b; }
.tag-badge.other { background: #f5f5f5; color: #616161; border: 1px solid #bdbdbd; }

/* Dark mode cho tag */
:deep(.dark) .tag-badge.cp { background: #01579b; color: #e1f5fe; }
:deep(.dark) .tag-badge.other { background: #424242; color: #eeeeee; }

</style>