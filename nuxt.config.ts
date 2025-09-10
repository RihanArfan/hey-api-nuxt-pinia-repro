// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@hey-api/nuxt', '@pinia/colada-nuxt', '@pinia/nuxt'],



  heyApi: {
    config: {
      input: 'https://raw.githubusercontent.com/sysadminsmedia/homebox/refs/heads/main/backend/app/api/static/docs/swagger.json',
      output: {
        path: 'app/lib/api',
      },
      plugins: [
        {
          name: '@hey-api/client-nuxt',
        },
        {
          name: '@pinia/colada',
          queryOptions: true,
        },
      ],
    },
  },
})
