<template>
  <v-form id="exchanger" class="exchanger">
    <div class="title">{{ pageItems[5].title }}</div>
    <v-card>
      <v-card-text style="text-align: center;">
        文章を読みやすくするための校正をします。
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
          <div class="exchange_button_area">
            <v-btn
              color="primary"
              class="button_toransform"
              @click.prevent="submit"
            >
              実行
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
    <pre id="for_browse" class="readable" v-html="exchanged_novel"></pre>
    <br />
    ＜注意＞
    <br />
    文章を読みやすくするための校正をしようとしていますがまだ全然できてません。
    <br />
    取り急ぎ、どのように係り受けがされているかだけ表示されるようにしてあります。
    <br />
    α版なので、文字数上限140文字でお願いします。
  </v-form>
</template>

<script>
import axios from 'axios'
import config from '~/config/default'

export default {
  data() {
    return {
      pageItems: config.pageItems,
      source: '',
      exchanged_novel: '',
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
    exchangeStyleModel: {
      get() {
        return this.exchangeStyle.value
      },
      set(exchangeStyle) {
        this.exchangeStyle = exchangeStyle.value
      },
    },
  },
  methods: {
    async submit() {
      try {
        if (this.source.replace(/\r?\n/g, '').length > 140) {
          this.exchanged_novel = '入力文字は140文字以内でお願いいたします。'
          return
        }
        this.exchanged_novel = ''

        const params = {
          tool: this.pageItems[4].title,
          text: this.source,
        }
        const ret = await axios
          .create()
          .post('_web_novel_ruvi_tool_fe/api/v1/readable', params)
          .catch(() => false)
        this.exchanged_novel = ret.data.exchangedNovel
      } catch (e) {
        this.exchanged_novel = 'Unexpected error is occured.'
      }
    },
    async copy_for_web() {
      await this.copy_for_clipboard(document.forms.exchanger.for_web.value)
    },
    async copy_for_clipboard(text) {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text)
        this.copied = true
        setTimeout(() => {
          this.copied = false
        }, 1000)
      }
    },
  },
  head() {
    return {
      title: this.pageItems[5].title,
    }
  },
}
</script>

<style>
.readable {
  padding: 12px;
  width: 100%;
  height: 500px;
  border: 1px solid;
  overflow: scroll;
  background: white;
  font-family: Osaka-mono, 'Osaka-等幅', 'ＭＳ ゴシック', monospace;
  font-size: 14px;
}
</style>
