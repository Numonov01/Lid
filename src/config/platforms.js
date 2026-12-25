// Platformalar (CRM'lar). Har bir platformada bir nechta akkaunt bo'lishi
// mumkin (masalan bir nechta API key). Yangi akkaunt qo'shish uchun
// tegishli platformaning `accounts` ro'yxatiga bitta obyekt qo'shing.
// Yangi mahsulot qo'shish uchun akkauntning `products` ro'yxatiga qator qo'shing.

export const DEFAULT_PLATFORM = "xavi";

export const PLATFORM_LABELS = {
  fayzli: "Fayzlibazar",
  xavi: "Xavi.uz",
  sotuvchi: "Sotuvchi",
};

export const PLATFORMS = {
  fayzli: {
    accounts: [
      {
        id: "tokhir",
        label: "Tokhir",
        api_key: "9880811763797215",
        products: [
          { label: "Zepter Nabor 3 tasi 1 da", stream: "azTYn17b", offer: 261 },
          {
            label: "ZERO FIT — Detox kukuni (100 gr)",
            stream: "GmTl7RGt",
            offer: 222,
          },
          { label: "Sidr Kukuni", stream: "AOZGdVDr", offer: 273 },
          {
            label: "O'tqop (dimlanish)",
            stream: "CIURG2cE",
            offer: 265,
          },
          {
            label: "Louis Vuitton (LV) atirlari 1+1 45ml",
            stream: "xufCmVdl",
            offer: 198,
          },
          {
            label: "ZERO FIT — Detox kukuni (new)",
            stream: "3Hr0sHKr",
            offer: 222,
          },
          { label: "Daloilul Hayrot", stream: "XX18XYxI", offer: 251 },
          {
            label: "Louis Vuitton (LV) atirlari 1+1 45ml (3)",
            stream: "Ux04M3SX",
            offer: 198,
          },
          { label: "Feramon 1+1", stream: "pqnHOnFk", offer: 282 },
          {
            label: "Louis Vuitton 1+1 45ml (4)",
            stream: "aWnLHTAm",
            offer: 198,
          },
          {
            label: "Tamaki Tashlashga",
            stream: "I0Ljgx7P",
            offer: 288,
          },
          {
            label: "Carholder",
            stream: "R5OEeanx",
            offer: 26,
          },
          {
            label: "Seaverek",
            stream: "1zXzjW9C",
            offer: 209,
          },
          { label: "Quvvat Asal", stream: "I6uGjaiO", offer: 133 },
          { label: "13 atir", stream: "5j3ABWTA", offer: 326 },
          { label: "Bioaqua guruch nabor", stream: "Ji1owN1U", offer: 103 },
          { label: "Harvard", stream: "waXeS7Kw", offer: 328 },
          { label: "Madagaskar", stream: "fruQiVJR", offer: 380 },
          { label: "Wi-Fi a9 Kamera", stream: "qPH4Lf4k", offer: 150 },
        ],
      },
      {
        id: "zukhra",
        label: "Zukhra",
        api_key: "5741531778327563",
        products: [
          { label: "Dyson Fen", stream: "Ami2Q8sM", offer: 42 },
          { label: "Sidr Kukuni 79", stream: "qvJizBEt", offer: 278 },
          {
            label: "Tamaki Tashlashga",
            stream: "8iklqQDR",
            offer: 288,
          },
          { label: "HB-P18 Fonar", stream: "pSVMNwCq", offer: 4 },
          { label: "Wi-Fi Simsiz mini-kamera", stream: "DyBaauPK", offer: 150 },
          {
            label: "Nafis taqinchoqlar to'plami",
            stream: "uvaihFZU",
            offer: 233,
          },
          {
            label: "Magic Sand — bolajonlar uchun",
            stream: "c0pexHPD",
            offer: 312,
          },
          { label: "Innova kreatin shampun", stream: "Nxpz1egn", offer: 317 },
          { label: "Ashab", stream: "uu54VqpI", offer: 197 },
          { label: "Bakarat", stream: "EdxMZ0rG", offer: 337 },
        ],
      },
    ],
  },
  xavi: {
    accounts: [
      {
        id: "tokhir",
        label: "Tokhir",
        api_key: "8235421784599192",
        products: [
          {
            label: "13 xil premium atir toplami",
            stream: "bmiFVhtk",
            offer: 278,
          },
          { label: "Feramon 21+ (30ML)", stream: "FJ0lBOwk", offer: 195 },
          { label: "Guruch Nabor", stream: "3V4cqpBv", offer: 105 },
          {
            label: "Hujjat va kitoblar uchun papka",
            stream: "hhlxfARN",
            offer: 259,
          },
          // { label: "Skeleton soat", stream: "UNStErBm", offer: 262 },
          { label: "Deyl Karnegi 4 ta qism", stream: "4EJKKR5y", offer: 60 },
          { label: "Harvard Metodi 109", stream: "lKzRzx17", offer: 289 },
          // {
          //   label: "6talik nabor",
          //   stream: "CdAa1l5Z",
          //   offer: 297,
          // },
          // {
          //   label: "Mille",
          //   stream: "6VNnldfD",
          //   offer: 296,
          // },
          // {
          //   label: "Tom ford",
          //   stream: "Nyt5UJUD",
          //   offer: 303,
          // },
          {
            label: "Arencia",
            stream: "cjKLqreW",
            offer: 161,
          },
          { label: "BULGARI ", stream: "SSXVCem8", offer: 277 },
          {
            label: "blu de chanel",
            stream: "TV3nldpG",
            offer: 10,
          },
          // { label: "POLISHING CLEANER ", stream: "VEQ1karJ", offer: 254 },
          { label: "Magie Noire", stream: "Hqb1hxT8", offer: 101 },
          // { label: "QUR’ON", stream: "M17GbGiu", offer: 286 },
          { label: "QURON FAZILATI", stream: "DH7KyNxO", offer: 58 },
          { label: "Lamsa ", stream: "I9vuBx8B", offer: 307 },
          // { label: "AirPods Pro 2 ", stream: "mSe4xVbu", offer: 30 },
          { label: "Choy", stream: "oFQHr6By", offer: 255 },
          { label: "Qashqirlar", stream: "x6Mqg4U6", offer: 314 },
          { label: "Xirsigiyoh", stream: "NTuzmLO1", offer: 318 },
          { label: "Quvvat Asal", stream: "czKc7T9W", offer: 70 },
          { label: "OYOQ YOQIMSIZ HIDDAN", stream: "W8Axi7IH", offer: 325 },
          { label: "Baliqchi xazinasi", stream: "Or2MU2NC", offer: 249 },
          {
            label: "papiloma yo'qotuvchi krem",
            stream: "17YbSisH",
            offer: 26,
          },
          { label: "Wi-fi A9", stream: "npi7oEGu", offer: 8 },
          { label: "Tungi led", stream: "KlD25zXq", offer: 335 },
          { label: "Zbor", stream: "BPQRftYf", offer: 191 },
          { label: "Aptechka Avtomobil", stream: "GKWzqdqd", offer: 173 },
        ],
      },
    ],
  },
  sotuvchi: {
    accounts: [
      {
        id: "tokhir",
        label: "Tokhir",
        // Sotuvchi kabinet → Sozlamalar → API → "Shaxsiy API kalit".
        // Parol o'zgarsa kalit ham o'zgaradi — shu yerda yangilang.
        api_key: "32704:39dccdb1be9f5996073438649b474bd8",
        products: [
          // Mahsulotlarni shu ko'rinishda qo'shing:
          // offer — oqim raqami emas (Oqim #301017), offer ID (getOffers'dagi)
          // { label: "Blu shanel", stream: "RwtX1", offer: 1136 },
          { label: "Deyl karnegi", stream: "HZ7Y4", offer: 2349 },
          { label: "bulgari", stream: "5NBPd", offer: 4322 },
          { label: "Mousuf", stream: "MeYd1", offer: 1707 },
          // { label: "Bir qoshiq", stream: "jgatq", offer: 4472 },
          { label: "Archa chiroq", stream: "RVgTq", offer: 4364 },
          { label: "Qashqirlar", stream: "5W9qW", offer: 4303 },
          { label: "Bir qoshiq", stream: "rcNiT", offer: 4631 },
          { label: "Chumoli dori", stream: "7qi2G", offer: 2983 },
          { label: "Now atir", stream: "TdWQq", offer: 2780 },
          { label: "Ramsh alhind", stream: "smGkX", offer: 1189 },
          { label: "Sevaverek ", stream: "Hqxoq", offer: 4313 },
        ],
      },
    ],
  },
};
