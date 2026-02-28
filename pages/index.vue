<template>
  <v-layout column align-center>
    <v-flex xs12 sm8 md6>
      <div class="text-center">
        ＼ WELCOME ／
        <br />
        <vuetify-logo />
      </div>
      <v-card>
        <v-card-title class="headline">
          Web小説投稿支援ツール
        </v-card-title>

        <v-list dense rounded>
          <v-list-item v-for="(item, i) in pageItems" :key="i" :to="item.to">
            <v-list-item-action>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-action>
            <v-list-item-content>
              <v-list-item-title v-text="item.title" />
            </v-list-item-content>
          </v-list-item>
        </v-list>
        <v-card-text>
          <p>
            Web小説を書くための、ニッチな支援ツールを提供します。
            <br />
            色々と便利なものもあってWeb小説にしか使えないこともないので、是非色々と有効利用してください。
          </p>
          <div class="text-xs-right">
            <em><small>&mdash; Author</small></em>
          </div>
        </v-card-text>
      </v-card>
      <br />

      <v-card>
        <v-card-text>
          <h3>変更履歴</h3>
          <ul>
            <li>2020/07/01: サービスリリース</li>
            <li>
              2020/07/07: 難易度選択機能実装と初出漢字のみルビを振る機能を実装
            </li>
            <li>
              2020/07/25:
              全ルビ消し変換とかな⇔カナ変換をリリース、各種レイアウト調整
            </li>
            <li>
              2020/08/02: 読みやすさ校正（α版）パイロット版仮リリース
            </li>
            <li>
              2020/08/09: 既ルビ振り箇所のスキップと難易度のバグフィックス
            </li>
          </ul>
        </v-card-text>
      </v-card>
    </v-flex>
  </v-layout>
</template>

<script>
import config from '~/config/default'
import VuetifyLogo from '~/components/VuetifyLogo.vue'

export default {
  components: {
    VuetifyLogo,
  },
  data() {
    return {
      pageItems: config.pageItems,
    }
  },
  head() {
    return {
      title: this.pageItems[0].title,
    }
  },
}
</script>
