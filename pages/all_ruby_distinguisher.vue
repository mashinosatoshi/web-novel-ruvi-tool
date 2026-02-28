<template>
  <v-form id="exchanger" class="exchanger">
    <div class="title">{{ pageItems[3].title }}</div>
    <v-card>
      <v-card-text style="text-align: center;">
        |振られたルビ《ふられたるび》を消《け》す&nbsp;→&nbsp;振られたルビを消す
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
              変換
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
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
      :value="exchangedNovel"
      outlined
      rows="4"
      no-resize
      readonly
    ></v-textarea>
    <br />
    ＜注意＞
    <br />
    このツールは、Web小説へ投稿する文章へ振られたルビ振りを全て消去するツールです。
    <br />
    消去対象のルビは同一行内で、「《××》」で振られたものかもしくは「|〇〇《××》」の形式で振られたものとします。
    <br />
    変換後の文章は実際に投稿サイトへアップロードし、利用者様の目視による確認と修正を必ず行うようお願いいたします。
    <br />
    当サービスを使用するにあたって発生した損害は、一切の責任を負いかねます。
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
      exchangedNovel: '',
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
    submit() {
      try {
        if (this.source.replace(/\r?\n/g, '').length > 20000) {
          this.exchangedNovel = '入力文字は２万文字以内でお願いいたします。'
          return
        }
        this.exchangedNovel = ''
        let tmpExchanged = ''
        const sources = this.source.split('\n')
        for (let i = 0; i < sources.length; i++) {
          tmpExchanged +=
            sources[i]
              .replace(/｜|\|(.*?)(《.*?》)/g, '$1')
              .replace(/(《.*?》)/g, '') + '\n'
        }

        this.exchangedNovel = tmpExchanged.trim()

        const params = {
          tool: this.pageItems[2].title,
          text: this.source,
        }
        axios
          .create()
          .post('_web_novel_ruvi_tool_fe/api/v1/logger', params)
          .catch(() => false)
      } catch (e) {
        this.exchangedNovel = 'Unexpected error is occured.'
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
      title: this.pageItems[3].title,
    }
  },
}
</script>
