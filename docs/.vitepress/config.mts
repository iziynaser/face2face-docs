import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'fa-IR',
  title: "face2face",
  description: "مستندات و راهنمای برنامه کاربردی",
  dir:'rtl',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'صفحه اصلی', link: '/' },
      {text:'معرفی نرم افزار',link:'/intro.md'},
      {text:'لایسنس برنامه',link:'/license.md'},
      { text: 'راهنمای کاربری', link: '/store-user-guide' },
    ],

    sidebar: [
      {
        text: '',
        items: [
          {text:'مشارکت',link:'/contrib.md'},
          { text: 'نسخه 1.0.0', link: '/versions/versions' },
          { text: 'نقشه راه', link: '/versions/roads' },
          { text: 'راهنمای مدیریت و پیکربندی', link: '/admin-guide' },
          { text: 'راهنمای توسعه', link: '/dev-guide' },
        ]
      },
      {
        text: 'راهنمای کاربری',
        items: [
          {text :'حسابداری',link: '/back-user-guide/acc'},
          {text :'کاتالوگ',link: '/back-user-guide/catalog'},
          {text :'محتوا',link: '/back-user-guide/content'},
          {text :'انبار',link: '/back-user-guide/inventory'},
          {text :'سفارش',link: '/back-user-guide/order'},
          {text :'کالا',link: '/back-user-guide/product'},
          {text :'ترفیعات',link: '/back-user-guide/promotion'},
        ]
      },
      {
        text: 'راهنمای کاربری',
        items: [
          {text :'client22',link: '/store-user-guide/client22'},
          {text :'dateTime',link: '/store-user-guide/dateTime'},
          {text :'frontend5',link: '/store-user-guide/frontend5'},
          {text :'readme1',link: '/store-user-guide/readme1'},
          {text :'readme2',link: '/store-user-guide/readme2'},
          {text :'road',link: '/store-user-guide/road'},
          {text :'upload',link: '/store-user-guide/upload'},
        ]
      },
      {
        text: 'راهنمای مدیریت و پیکربندی',
        items: [
          {text :'configuration',link:'/admin-guide/configuration'},
          {text:'installation',link:'/admin-guide/installation'},
          {text:'monitoring',link:'/admin-guide/monitoring'},
          {text:'security',link:'/admin-guide/security'},
        ]
      },
      {
        text: 'راهنمای توسعه',
        items: [
          {text:'api',link:'/dev-guide/api'},
          {text:'architecture',link:'/dev-guide/architecture'},
          {text:'backend',link:'/dev-guide/backend'},
          {text:'build-release',link:'/dev-guide/build-release'},
          {text:'builder',link:'/dev-guide/builder'},
          {text:'collectors',link:'/dev-guide/collectors'},
          {text:'docker',link: '/dev-guide/docker'},
          {text:'frontend',link:'/dev-guide/frontend'},
          {text:'jpql',link:'/dev-guide/jpql'},
          {text:'map',link:'/dev-guide/map'},
          {text:'mapstruct',link:'/dev-guide/mapstruct'},
          {text:'page',link:'/dev-guide/page'},
          {text:'problem',link:'/dev-guide/problem'},
          {text:'queryparam',link:'/dev-guide/queryParam'},
          {text:'redis',link: '/dev-guide/redis'},
          {text:'stream',link:'/dev-guide/stream'}
        ]
      },{
      text: 'پرسش و پاسخ',
        items: [
          {text: 'پرسش 1',link: '/question/'},
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/iziynaser' }
    ],
    footer: {
      message: `
        Released under the 
        <a href="/LICENSE" target="_blank">MIT License</a>.
        > این مستندات در حال رشد هستند و مشارکت آزاد است.
      `,
      copyright: `
        © 2025 Naser Iziy ·
        <a href="https://www.linkedin.com/in/iziy"
           target="_blank"
           rel="noopener">
          LinkedIn
        </a>              `
    }
  }
})
