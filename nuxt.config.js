import colors from 'vuetify/es5/util/colors'
import bodyparser from 'body-parser'

export default {
  /*
   ** Nuxt rendering mode
   ** See https://nuxtjs.org/api/configuration-mode
   */
  mode: 'universal',
  /*
   ** Nuxt target
   ** See https://nuxtjs.org/api/configuration-target
   */
  target: 'server',
  /*
   ** Headers of the page
   ** See https://nuxtjs.org/api/configuration-head
   */
  head: {
    titleTemplate: '%s - Web小説投稿支援ツール',
    title: process.env.npm_package_name || '',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: process.env.npm_package_description || '',
      },
      {
        keyword:
          'Web小説,小説,無料,フリー,フリーツール,無料ツール,自動化,自動ツール,自動ルビ振り,自動漢字ルビ振り,ルビ振り,ルビ,創作,創作支援ツール',
        description:
          'Web小説を書くための、ニッチな支援ツールをフリーで提供します。Web小説にしか使えないこともないです、色々と便利なものもあるので是非有効利用してください。',
      },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },
  /*
   ** Global CSS
   */
  css: [],
  /*
   ** Plugins to load before mounting the App
   ** https://nuxtjs.org/guide/plugins
   */
  plugins: [],
  /*
   ** Auto import components
   ** See https://nuxtjs.org/api/configuration-components
   */
  components: true,
  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    // Doc: https://github.com/nuxt-community/eslint-module
    '@nuxtjs/eslint-module',
    '@nuxtjs/vuetify',
  ],
  /*
   ** Nuxt.js modules
   */
  modules: [
    // Doc: https://axios.nuxtjs.org/usage
    '@nuxtjs/axios',
    [
      '@nuxtjs/google-adsense',
      {
        id: 'ca-pub-xxxxxxxxxxxxxxxxxxxxxxx',
        pageLevelAds: true,
        analyticsUacct: 'UA-xxxxxxxx-1',
        analyticsDomainName: 'web-novel-ruvi-tool.com/',
      },
    ],
  ],
  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  axios: {},
  /*
   ** vuetify module configuration
   ** https://github.com/nuxt-community/vuetify-module
   */
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      dark: false,
      themes: {
        light: {
          primary: colors.red.darken1,
          secondary: colors.blue.darken2,
        },
        dark: {
          primary: colors.blue.darken2,
          secondary: colors.amber.darken3,
        },
      },
    },
  },
  /*
   ** Build configuration
   ** See https://nuxtjs.org/api/configuration-build/
   */
  build: {},
  serverMiddleware: [
    bodyparser.json(),
    {
      path: '_web_novel_ruvi_tool_fe/api/v1/exchange',
      handler: '~/server/all_ruby_exchanger_server.js',
    },
    {
      path: '_web_novel_ruvi_tool_fe/api/v1/readable',
      handler: '~/server/readable.js',
    },
    {
      path: '_web_novel_ruvi_tool_fe/api/v1/logger',
      handler: '~/server/logger_server.js',
    },
  ],
}
