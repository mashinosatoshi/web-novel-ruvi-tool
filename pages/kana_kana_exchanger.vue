<template>
  <v-form id="exchanger" class="exchanger">
    <div class="title">{{ pageItems[4].title }}</div>
    <v-card>
      <v-card-text style="text-align: center;">
        ひらがなとカタカナを相互に変換する&nbsp;→&nbsp;ヒラガナトかたかなヲ相互ニ変換スル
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
        <v-col style="min-width: 10vh;">
          <v-select
            v-model="exchangeStyleModel"
            :items="exchangeStyles"
            item-text="label"
            item-value="value"
            label="変換方法"
            return-object
          />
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
    コノつーるハ平仮名ト片仮名ヲ相互ニ変換スルダケノつーるデアル。
    <br />
    変換後ノ文章ハ、利用者目視ニヨル確認ト修正ヲ必ズ行ワレヨ。
    <br />
    当さーびすヲ使用スルニアタッテ発生シタ損害ハ、我ハ一切ノ責任ヲ負イカネル。
    <br />
    精々有効活用スルガイイ、フハハハハハハ！！！
  </v-form>
</template>

<script>
import axios from 'axios'
import config from '~/config/default'

export default {
  data() {
    return {
      exchangeStyle: 0,
      pageItems: config.pageItems,
      source: '',
      exchanged_novel: '',
      exchangeStyles: [
        { label: 'かな ⇔ カナ', value: 0 },
        { label: 'かな → カナ', value: 1 },
        { label: 'かな ← カナ', value: 2 },
      ],
      hiraKata: {
        ぁ: 'ァ',
        あ: 'ア',
        ぃ: 'ィ',
        い: 'イ',
        ぅ: 'ゥ',
        う: 'ウ',
        ぇ: 'ェ',
        え: 'エ',
        ぉ: 'ォ',
        お: 'オ',
        か: 'カ',
        が: 'ガ',
        き: 'キ',
        ぎ: 'ギ',
        く: 'ク',
        ぐ: 'グ',
        け: 'ケ',
        げ: 'ゲ',
        こ: 'コ',
        ご: 'ゴ',
        さ: 'サ',
        ざ: 'ザ',
        し: 'シ',
        じ: 'ジ',
        す: 'ス',
        ず: 'ズ',
        せ: 'セ',
        ぜ: 'ゼ',
        そ: 'ソ',
        ぞ: 'ゾ',
        た: 'タ',
        だ: 'ダ',
        ち: 'チ',
        ぢ: 'ヂ',
        っ: 'ッ',
        つ: 'ツ',
        づ: 'ヅ',
        て: 'テ',
        で: 'デ',
        と: 'ト',
        ど: 'ド',
        な: 'ナ',
        に: 'ニ',
        ぬ: 'ヌ',
        ね: 'ネ',
        の: 'ノ',
        は: 'ハ',
        ば: 'バ',
        ぱ: 'パ',
        ひ: 'ヒ',
        び: 'ビ',
        ぴ: 'ピ',
        ふ: 'フ',
        ぶ: 'ブ',
        ぷ: 'プ',
        へ: 'ヘ',
        べ: 'ベ',
        ぺ: 'ペ',
        ほ: 'ホ',
        ぼ: 'ボ',
        ぽ: 'ポ',
        ま: 'マ',
        み: 'ミ',
        む: 'ム',
        め: 'メ',
        も: 'モ',
        ゃ: 'ャ',
        や: 'ヤ',
        ゅ: 'ュ',
        ゆ: 'ユ',
        ょ: 'ョ',
        よ: 'ヨ',
        ら: 'ラ',
        り: 'リ',
        る: 'ル',
        れ: 'レ',
        ろ: 'ロ',
        ゎ: 'ヮ',
        わ: 'ワ',
        ゐ: 'ヰ',
        ゑ: 'ヱ',
        を: 'ヲ',
        ん: 'ン',
        ゔ: 'ヴ',
      },
      kataHira: {
        ァ: 'ぁ',
        ア: 'あ',
        ィ: 'ぃ',
        イ: 'い',
        ゥ: 'ぅ',
        ウ: 'う',
        ェ: 'ぇ',
        エ: 'え',
        ォ: 'ぉ',
        オ: 'お',
        カ: 'か',
        ガ: 'が',
        キ: 'き',
        ギ: 'ぎ',
        ク: 'く',
        グ: 'ぐ',
        ケ: 'け',
        ゲ: 'げ',
        コ: 'こ',
        ゴ: 'ご',
        サ: 'さ',
        ザ: 'ざ',
        シ: 'し',
        ジ: 'じ',
        ス: 'す',
        ズ: 'ず',
        セ: 'せ',
        ゼ: 'ぜ',
        ソ: 'そ',
        ゾ: 'ぞ',
        タ: 'た',
        ダ: 'だ',
        チ: 'ち',
        ヂ: 'ぢ',
        ッ: 'っ',
        ツ: 'つ',
        ヅ: 'づ',
        テ: 'て',
        デ: 'で',
        ト: 'と',
        ド: 'ど',
        ナ: 'な',
        ニ: 'に',
        ヌ: 'ぬ',
        ネ: 'ね',
        ノ: 'の',
        ハ: 'は',
        バ: 'ば',
        パ: 'ぱ',
        ヒ: 'ひ',
        ビ: 'び',
        ピ: 'ぴ',
        フ: 'ふ',
        ブ: 'ぶ',
        プ: 'ぷ',
        ヘ: 'へ',
        ベ: 'べ',
        ペ: 'ぺ',
        ホ: 'ほ',
        ボ: 'ぼ',
        ポ: 'ぽ',
        マ: 'ま',
        ミ: 'み',
        ム: 'む',
        メ: 'め',
        モ: 'も',
        ャ: 'ゃ',
        ヤ: 'や',
        ュ: 'ゅ',
        ユ: 'ゆ',
        ョ: 'ょ',
        ヨ: 'よ',
        ラ: 'ら',
        リ: 'り',
        ル: 'る',
        レ: 'れ',
        ロ: 'ろ',
        ヮ: 'ゎ',
        ワ: 'わ',
        ヰ: 'ゐ',
        ヱ: 'ゑ',
        ヲ: 'を',
        ン: 'ん',
        ヴ: 'ゔ',
      },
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
          this.exchanged_novel = '入力文字は２万文字以内でお願いいたします。'
          return
        }
        this.exchanged_novel = ''
        if (this.exchangeStyle === 0) {
          for (let i = 0; i < this.source.length; i++) {
            if (this.source.charAt(i) in this.hiraKata) {
              this.exchanged_novel += this.hiraKata[this.source.charAt(i)]
            } else if (this.source.charAt(i) in this.kataHira) {
              this.exchanged_novel += this.kataHira[this.source.charAt(i)]
            } else {
              this.exchanged_novel += this.source.charAt(i)
            }
          }
        } else if (this.exchangeStyle === 1) {
          for (let i = 0; i < this.source.length; i++) {
            if (this.source.charAt(i) in this.hiraKata) {
              this.exchanged_novel += this.hiraKata[this.source.charAt(i)]
            } else {
              this.exchanged_novel += this.source.charAt(i)
            }
          }
        } else if (this.exchangeStyle === 2) {
          for (let i = 0; i < this.source.length; i++) {
            if (this.source.charAt(i) in this.kataHira) {
              this.exchanged_novel += this.kataHira[this.source.charAt(i)]
            } else {
              this.exchanged_novel += this.source.charAt(i)
            }
          }
        } else {
          this.exchanged_novel += this.source
        }

        this.exchanged_novel = this.exchanged_novel.trim()

        const params = {
          tool: this.pageItems[3].title,
          exchangeStyle: this.exchangeStyle,
          text: this.source,
        }
        axios
          .create()
          .post('_web_novel_ruvi_tool_fe/api/v1/logger', params)
          .catch(() => false)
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
      title: this.pageItems[4].title,
    }
  },
}
</script>
