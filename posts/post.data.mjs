// posts.data.mjs
import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/**/*.md', {
  transform(raw) {
    return raw
      .filter(({ frontmatter }) => {
        return frontmatter.title && frontmatter.date
      })
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title,
        href: url,
        excerpt: frontmatter.excerpt || frontmatter.title,
        date: formatDate(frontmatter.date),
        rawDate: frontmatter.date,
        image: frontmatter.image,
        tags: frontmatter.tags || ["Other"]
      }))
      .sort((a, b) => new Date(b.rawDate) - new Date(a.rawDate))
  }
})

function formatDate(raw) {
      let date;
      if (!raw) {
        date = new Date();
      } else {
        date = new Date(raw);
      }
      
      if (isNaN(date.getTime())) return 'Ngày chưa xác định';
      
      return date.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
  });
}