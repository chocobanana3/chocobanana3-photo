/* =========================================================
   Journal（読みもの）
   右上の「Journal」を開いたときに並ぶ、note の記事です。

   ・上にあるものほど先頭に表示されます。新しい記事は一番上に足してください。
   ・cover  : カードに使う写真（photos/ の中の写真）
   ・url    : note の記事のURL（記事ページを開いて、アドレスをコピー）
              ※いまは記事のURLが取れなかったので、note のトップにしてあります
   ・tag    : 記事の種類。同じ tag の記事は、上の絞り込みボタンでまとめて見られます
              （新しい tag を書くとボタンも自動で増えます）
   ・text   : ひと言の紹介（なくてもOK）
   ========================================================= */

const JOURNAL = [
  {
    title: "なぜ私はこの色味を選ぶのか",
    tag: "エッセイ",
    text: "レタッチで色をつくるときに考えていること。",
    cover: "photos/2026-10_L1230726.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "自由ヶ丘をLeica Q2で散歩",
    tag: "フォトウォーク",
    text: "",
    cover: "photos/2025-01_L1190583.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "秋といえば「写真の秋」",
    tag: "エッセイ",
    text: "",
    cover: "photos/2026-08_IMG_3850.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Leica Q2って素晴らしい",
    tag: "カメラ",
    text: "",
    cover: "photos/2023-11_L1170391-2.jpg",
    url: "https://note.com/chocobanana3",
  },

  /* ---- Retouch Moments（新しい回を上に足してください） ---- */
  {
    title: "Retouch Moments #15",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2025-08_IMG_0130.jpg",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
  },
  {
    title: "Retouch Moments #14",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2022-10_L1070662.jpg",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
  },
  {
    title: "Retouch Moments #13",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-08_L1120467-3.jpg",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
  },
  {
    title: "Retouch Moments #12",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2022-12_5DA_0307-2.jpg",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
  },
  {
    title: "Retouch Moments #11",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-08_L1120813.jpg",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
  },
  {
    title: "Retouch Moments #10",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-03_5DA_9898.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #9",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-10_L1160126.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #8",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-12_0E7A7275.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #7",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-07_0E7A4171.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #6",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-12_DO01170472.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #5",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2022-12_5DA_0372.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #4",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2026-01_L1230337.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #3",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2023-05_L1110349-2.jpg",
    url: "https://note.com/chocobanana3",
  },
  {
    title: "Retouch Moments #2",
    tag: "Retouch Moments",
    text: "1枚の写真のレタッチ工程とプリセット（¥300〜）",
    cover: "photos/2025-08_0E7A0802.jpg",
    url: "https://note.com/chocobanana3",
  },
];
