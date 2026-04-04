<template>
  <div class="hero-section">
    <h1 class="name">{{ name }}</h1>
    <p class="subtitle">{{ subtitle }}</p>
    <div class="divider"></div>
  </div>
</template>

<script setup>
defineProps(['name', 'subtitle'])
</script>

<style scoped>
.hero-section {
  padding: 4rem 0 2rem;
  text-align: center;
}
.name {
  font-size: 3rem;
  font-weight: 800;
  background: linear-gradient(120deg, var(--vp-c-brand), #646cff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.subtitle {
  font-size: 1.2rem;
  color: var(--vp-c-text-2);
  margin-top: 0.5rem;
}
.divider {
  width: 50px;
  height: 4px;
  background: var(--vp-c-brand);
  margin: 2rem auto;
  border-radius: 2px;
}
</style>