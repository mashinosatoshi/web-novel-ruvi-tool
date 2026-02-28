<template>
  <v-app dark>
    <v-navigation-drawer
      v-model="drawer"
      :mini-variant="miniVariant"
      :clipped="clipped"
      fixed
      app
    >
      <v-list>
        <v-list-item
          v-for="(item, i) in pageItems"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title v-text="item.title" />
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-app-bar :clipped-left="clipped" fixed app>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title v-text="title" />
      <v-spacer />
    </v-app-bar>
    <v-main>
      <div class="ad-center"></div>
      <v-container>
        <nuxt />
      </v-container>
      <div class="ad-center">
        <adsbygoogle />
      </div>
    </v-main>
    <v-footer :absolute="!fixed" app>
      <span>&copy; {{ new Date().getFullYear() }} Author</span>
    </v-footer>
  </v-app>
</template>

<script>
import config from '~/config/default'
export default {
  data() {
    return {
      clipped: false,
      drawer: false,
      fixed: false,
      pageItems: config.pageItems,
      miniVariant: false,
      right: true,
      rightDrawer: false,
      title: 'Web小説投稿支援ツール',
    }
  },
}
</script>
<style>
.ad-center {
  text-align: center;
}

.container {
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  text-align: left;
}

.title {
  font-family: 'Quicksand', 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 300;
  font-size: 50px;
  color: #35495e;
  letter-spacing: 1px;
  text-align: center;
}
.detail {
  font-family: 'Quicksand', 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: #35495e;
  letter-spacing: 1px;
  text-align: center;
}
.button_toransform {
  width: 200pt;
  margin-top: 16px;
}

.exchanger {
  width: 100%;
}

.exchange_button_area {
  text-align: center;
}

.text {
  width: 100%;
  height: 100px;
}
.preview {
  padding: 12px;
  width: 100%;
  height: 125px;
  border: 1px solid;
  overflow: scroll;
  background: white;
}
rt {
  font-size: 6px;
}
.copied {
  color: red;
}
</style>
