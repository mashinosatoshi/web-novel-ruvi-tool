<template>
  <v-form id="exchanger" class="exchanger">
    <div class="title">{{ pageItems[1].title }}</div>
    <v-card>
      <v-card-text style="text-align: center;">
        全ての漢字にルビを振る&nbsp;→&nbsp;|全《すべ》ての|漢字《かんじ》にルビを|振《ふ》る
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
          <v-select
            v-model="difficultyModel"
            :items="difficulties"
            item-text="label"
            item-value="value"
            label="変換難易度"
            return-object
          />
        </v-col>
        <v-col>
          <v-checkbox v-model="firstOnlyModel" label="初出のみ変換" />
        </v-col>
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
      <template v-slot:activator="{ on, attrs }">
        <v-btn color="secondary" dark v-bind="attrs" v-on="on">
          プレビュー
        </v-btn>
      </template>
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
    本ツールは「MeCab」の形態素解析エンジンを使用しており、100%の制度を約束するものではありません。
    <br />
    難読漢字や固有の熟語に関しては、変換精度が著しく下がる可能性があります。
    <br />
    ｜《》と|《》の形式ですでに振られているルビに関しては、追加で変換することはいたしません。
    <br />
    変換後の文章は実際に投稿サイトへアップロードし、利用者様の目視による確認と修正を必ず行うようお願いいたします。
    <br />
    当サービスを使用するにあたって発生した損害は、一切の責任を負いかねます。
    <br />
  </v-form>
</template>

<script>
import axios from 'axios'
import config from '~/config/default'

export default {
  data() {
    return {
      pageItems: config.pageItems,
      difficulties: [
        { label: '全漢字変換', value: 0 },
        { label: '小学一年生学習用', value: 1 },
        { label: '小学二年生学習用', value: 2 },
        { label: '小学三年生学習用', value: 3 },
        { label: '小学四年生学習用', value: 4 },
        { label: '小学五年生学習用', value: 5 },
        { label: '小学六年生学習用', value: 6 },
      ],
      difficulty: 0,
      firstOnly: 0,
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
    difficultyModel: {
      get() {
        return this.difficulty.value
      },
      set(difficulty) {
        this.difficulty = difficulty.value
      },
    },
    firstOnlyModel: {
      get() {
        return this.firstOnly
      },
      set(firstOnly) {
        this.firstOnly = firstOnly
      },
    },
  },
  methods: {
    async submit() {
      if (this.source.replace(/\r?\n/g, '').length > 20000) {
        this.exchanged_novel = '入力文字は２万文字以内でお願いいたします。'
        this.exchanged_browse = '入力文字は２万文字以内でお願いいたします。'
        return
      }
      const params = {
        tool: this.pageItems[1].title,
        difficulty: this.difficulty,
        firstOnly: this.firstOnly,
        text: this.source,
      }
      const ret = await axios
        .create()
        .post('_web_novel_ruvi_tool_fe/api/v1/exchange', params)
        .catch(() => false)
      this.exchanged_novel = ret.data.exchangedNovel.trim()
      this.exchanged_browse = ret.data.exchangedBrowse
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
      title: this.pageItems[1].title,
    }
  },
}
</script>
