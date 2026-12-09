/* =========================================================
   Lightroom プリセットの作例写真
   「Lightroom プリセット」を開いたときの右側に並ぶ写真です。

   ・写真は photos/ フォルダに入れて、photos のリストにファイル名を書きます。
     （例：photos/presets/vol2/ のように、ボリューム毎にフォルダを分けてもOK）
   ・パネルには先頭から6枚まで並びます（1枚目が大きく表示されます）。
     7枚目以降もリストに入れておくと、その写真を開いたときに
     「この色は レタッチラボ vol.X で作れます」と表示されます。
   ・写真は note の各マガジンの記事に載っている作例と同じものです（2026-12-09 照合）。
   ========================================================= */

const PRESETS = [
  {
    vol: "vol.2",
    name: "レタッチラボ vol.2",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
    note: "Retouch Moments #11–15。ノスタルジックな色に。",
    photos: [
      "photos/2025-01_L1190606.jpg",
      "photos/2025-01_L1190578.jpg",
    ],
  },
  {
    vol: "vol.1",
    name: "レタッチラボ vol.1",
    url: "https://note.com/chocobanana3/m/m149cf7170a3c",
    note: "Retouch Moments #1–10。日常の一枚をフィルムライクに。",
    photos: [
      "photos/2025-01_L1190407.jpg",
      "photos/2025-04_DO01190779.jpg",
      "photos/2025-01_L1190587.jpg",
      "photos/2023-08_R0003182.jpg",
      "photos/2025-01_L1190527.jpg",
      "photos/2025-01_L1190341.jpg",
      "photos/2023-08_L1120237-4.jpg",
      "photos/2024-06_L1009064.jpg",
    ],
  },
  {
    vol: "vol.0",
    name: "レタッチラボ vol.0",
    url: "https://note.com/chocobanana3/m/mf8e7460db85c",
    note: "玉ボケ・カフェ・水族館・秋。身近な写真のレタッチ10本。",
    photos: [
      "photos/2022-09_L1060851.jpg",
      "photos/2024-09_L1009165.jpg",
      "photos/2023-05_DO01110464.jpg",
      "photos/2022-08_L1050219-3.jpg",
      "photos/2023-07_IMG_1819.jpg",
      "photos/2022-12_L1080609-2.jpg",
      "photos/2024-10_L1009234.jpg",
      "photos/2023-11_DO01170254.jpg",
      "photos/2023-11_DO01170257.jpg",
      "photos/2023-11_L1170391-2.jpg",
      "photos/2022-09_L1060847.jpg",
      "photos/2023-07_IMG_1824.jpg",
      "photos/2022-04_IMG_4360.jpg",
      "photos/2023-11_rqq.jpg",
    ],
  },
];
