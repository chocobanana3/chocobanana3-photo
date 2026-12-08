/* =========================================================
   Lightroom プリセットの作例写真
   「Lightroom プリセット」を開いたときの右側に並ぶ写真です。

   ・写真は photos/ フォルダに入れて、photos のリストにファイル名を書きます。
     （例：photos/presets/vol2/ のように、ボリューム毎にフォルダを分けてもOK）
   ・1つのボリュームに6枚まで並びます（1枚目が大きく表示されます）。
   ・いまは仮の写真が入っています。あとで差しかえてください。
   ========================================================= */

const PRESETS = [
  {
    vol: "vol.2",
    name: "レタッチラボ vol.2",
    url: "https://note.com/chocobanana3/m/m87d046a01f45",
    note: "夜の街と灯りを、深く鮮やかに。",
    photos: [
      "photos/2022-10_L1070662.jpg",
      "photos/2022-12_5DA_0372.jpg",
      "photos/2022-12_5DA_0307-2.jpg",
      "photos/2023-10_L1160183.jpg",
      "photos/2023-07_0E7A4171.jpg",
      "photos/2023-03_5DA_9898.jpg",
    ],
  },
  {
    vol: "vol.1",
    name: "レタッチラボ vol.1",
    url: "https://note.com/chocobanana3/m/m149cf7170a3c",
    note: "やわらかい光と、春の淡い色に。",
    photos: [
      "photos/2026-04_0E7A1222.jpg",
      "photos/2023-03_5DA_9840.jpg",
      "photos/2023-03_L1100374.jpg",
      "photos/2024-04_L1008511.jpg",
      "photos/2025-04_DO01190779.jpg",
      "photos/2026-04_0E7A1221.jpg",
    ],
  },
  {
    vol: "vol.0",
    name: "レタッチラボ vol.0",
    url: "https://note.com/chocobanana3/m/mf8e7460db85c",
    note: "海と空の青を、フィルムのように。",
    photos: [
      "photos/2026-10_L1230726.jpg",
      "photos/2022-09_L1060408.jpg",
      "photos/2026-10_L1230699.jpg",
      "photos/2025-08_IMG_0130.jpg",
      "photos/2023-10_L1160706.jpg",
      "photos/2026-10_L1230746.jpg",
    ],
  },
];
