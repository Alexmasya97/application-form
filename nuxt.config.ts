export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@vueuse/nuxt', '@nuxt/fonts'],
  fonts: {
    families: [{name: 'PT Sans', provider: 'google'}]
  },

  css: ['~/assets/scss/global.scss'],
  
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
           
          `
        }
      }
    }
  },
   imports: {
    dirs: ['composables']
  },
 
})