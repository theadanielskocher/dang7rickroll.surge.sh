import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "dang7rickroll blog",
  description: "dang7rickroll blog",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Posts', link: '/posts' },
 //     { text: 'Posts', link: '/posts/'},
      { text: 'About', link: '/about'},
      { text: 'Markdown Editor', link: 'https://dbrr-markdown-editor.surge.sh/'},
    ],

    aside: 'left',
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/theadanielskocher/dang7rickroll.surge.sh' },
      { icon: 'facebook', link: 'https://facebook.com/godnient'}
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: 'Powered by Vitepress & Surge.',
      copyright: 'Developed by Nguyen Dinh Hai Dang'
    },

    logo: '/dbrrlogo.svg',
  },

  markdown: {
    math : true
  },

  transformPageData(pageData) {
    const { frontmatter, relativePath } = pageData

    if (!frontmatter.date) {
      // Dùng ngày hiện tại nếu chưa có
      frontmatter.date = new Date().toISOString().split('T')[0]
    }

    return pageData
  }
})
