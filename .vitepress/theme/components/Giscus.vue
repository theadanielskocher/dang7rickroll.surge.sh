<template>
  <div ref="el" class="giscus-wrapper" />
</template>

<script setup>
import { onMounted, ref } from 'vue'

const el = ref(null)

onMounted(() => {
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.setAttribute('data-repo', 'theadanielskocher/dang7rickroll.surge.sh')
  script.setAttribute('data-repo-id', 'R_kgDOM-m_JA')
  script.setAttribute('data-category', 'General')
  script.setAttribute('data-category-id', 'DIC_kwDOM-m_JM4CslU9')
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-theme', 'preferred_color_scheme') // hoặc 'preferred_color_scheme'
  script.setAttribute('crossorigin', 'anonymous')
  script.async = true
  el.value.appendChild(script)
})
</script>

<style scoped>
.giscus-wrapper {
  margin-top: 3rem;
}
</style>
