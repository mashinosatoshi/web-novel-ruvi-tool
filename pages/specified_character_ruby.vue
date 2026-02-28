<template>
  <v-form id="exchanger" class="exchanger">
    <div class="title">{{ pageItems[2].title }}</div>
    <v-card>
      <v-card-text style="text-align: center;">
        ルビ振りされている|文字列くん《もじもじくん》のルビを、同じ文字列くん《うおおおおおおおお》に振る
        <br />
        &nbsp;&nbsp;&nbsp;→&nbsp;ルビ振りされている|文字列くん《もじもじくん》のルビを、同じ|文字列くん《もじもじくん》に振る
      </v-card-text>
    </v-card>
    <br />
    変換前文章入力
    <br />
    <v-textarea
      v-model="sourceModel"
      outlined
      no-resize
      rows="4"
      class="text"
    ></v-textarea>
    <v-container style="min-height: 0vh; text-align: center;">
      <v-row>
        <v-col>
          <v-btn
            color="primary"
            class="button_toransform"
            @click.prevent="submit"
          >
            変換
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
    <v-dialog v-model="dialog" width="800px">
      <v-card>
        <v-card-title>
          <span class="headline">プレビュー</span>
        </v-card-title>
        <v-card-text v-html="exchanged_browse" />
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="dialog = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-btn color="secondary" @click.prevent="copy_for_web">
      クリップボードにコピー
    </v-btn>
    <span v-if="copied" class="copied">
      Copied!
    </span>
    <br />
    <v-textarea
      id="for_web"
      class="text"
      :value="exchanged_novel"
      outlined
      rows="4"
      no-resize
      readonly
    ></v-textarea>
    <br />
    ＜注意＞
    <br />
    本ツールは、すでにルビが振られている文字列と同じ文字列に対して自動でルビを振ります。
    <br />
    ルビは前後にある同じ文字列に対して振ります。
    <br />
    ルビは初出のものを使用し、後で別のルビが振られているものに関しては上書きします。
    <br />
    変換後の文章は実際に投稿サイトへアップロードし、利用者様の目視による確認と修正を必ず行うようお願いいたします。
    <br />
    当サービスを使用するにあたって発生した損害は、一切の責任を負いかねます。
    <br />
  </v-form>
</template>

<script>
import config from '~/config/default'

export default {
  data() {
    return {
      pageItems: config.pageItems,
      source: '',
      exchanged_novel: '',
      exchanged_browse: '',
      dialog: false,
      copied: false,
    }
  },
  computed: {
    sourceModel: {
      get() {
        return this.source
      },
      set(source) {
        this.source = source
      },
    },
  },
  methods: {
    submit() {
      if (this.source.replace(/\r?\n/g, '').length > 20000) {
        this.exchanged_novel = '入力文字は２万文字以内でお願いいたします。'
        this.exchanged_browse = '入力文字は２万文字以内でお願いいたします。'
        return
      }
      let re = /｜(.*?)《(.*?)》/g
      const list = {}
      for (const m of this.source.matchAll(re)) {
        if (!(m[1] in list)) {
          list[m[1]] = m[2]
        }
      }
      re = /\|(.*?)《(.*?)》/g
      for (const m of this.source.matchAll(re)) {
        if (!(m[1] in list)) {
          list[m[1]] = m[2]
        }
      }
      let dist = this.source
      // for (const lkey of list) {
      for (const [lkey, value] of Object.entries(list)) {
        // まずはキーワードとその前にあるパイプを消す
        re = new RegExp('[｜|]' + lkey, 'g')
        dist = dist.replace(re, lkey)
        // その上で、括弧を消す
        re = new RegExp(lkey + '《.*?》', 'g')
        dist = dist.replace(re, lkey)
        // で、改めて振り直す
        re = new RegExp(lkey, 'g')
        dist = dist.replace(re, '|' + lkey + '《' + value + '》')
      }

      this.exchanged_novel = dist
      this.exchanged_browse = dist
    },
    async copy_for_web() {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          document.forms.exchanger.for_web.value
        )
        this.copied = true
        setTimeout(() => {
          this.copied = false
        }, 1000)
      }
    },
  },
  head() {
    return {
      title: this.pageItems[2].title,
    }
  },
}
</script>
