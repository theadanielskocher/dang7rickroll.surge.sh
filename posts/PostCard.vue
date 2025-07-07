<template> 
        <p style="text-align:left; font-size: 18px; line-height: 3.0;"><a :href="href">{{ title }}</a>
          <span style="float:right; font-size:15px; color: #808080;">{{ date }}</span>
        </p>
  </template>
  
  <script>
  export default {
    props: {
      title: {
        type: String,
        required: true,
      },
      date: {
        type: String,
        required: true,
      },
      href: {
        type: String,
        required: true,
      },
    },
    methods: {
      truncateText(text, length) {
        if (text.length > length) {
          return text.substring(0, length) + "...";
        }
        return text;
      },
    },
  };
  </script>
  
  <style scoped>
  .media {
    width: 45%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
  
  .details {
    margin-left: 1.2rem;
  }
  
  .title {
    border-top: none;
    font-size: 18px;
  }
  
  .name {
    margin: 0 0;
    font-size: 0.7rem;
    color: #999;
  }
  
  .date {
    color: #999;
    font-family: 'Consolas', monospace;
  }
  </style>