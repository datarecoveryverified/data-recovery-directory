export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  ssr: true,
  app: {
    head: {
      title: 'DataRecovery.Directory — Find Certified Data Recovery Labs Near You',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'The #1 directory for verified data recovery labs and specialists. Find trusted companies near you — filtered by device type, turnaround, price, and certifications.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700&display=swap'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css']
})
