const questions = [
  {
    id: 1,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "Şekiller sırayla tekrar ediyor. Soru işaretinin yerine hangisi gelmeli?",
    visual: "🟡  🔺  🟡  🔺  🟡  ?",
    choices: ["🔺", "🟡", "🟩", "🔵"],
    answer: 0,
    explanation: "Sarı daire ve turuncu üçgen sırayla geliyor. Bu kez turuncu üçgen gelmeli."
  },
  {
    id: 2,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Kolay",
    prompt: "Sayılar ikişer artıyor. Boş yere hangi sayı gelmeli?",
    visual: "2   ·   4   ·   6   ·   ?",
    choices: ["7", "8", "9", "10"],
    answer: 1,
    explanation: "Her adımda 2 ekliyoruz: 2, 4, 6 ve sonra 8."
  },
  {
    id: 3,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Hangisi diğerlerinden farklı bir gruptadır?",
    visual: "🍎     🍐     🥕     🍑",
    choices: ["Elma", "Armut", "Havuç", "Şeftali"],
    answer: 2,
    explanation: "Elma, armut ve şeftali meyvedir. Havuç ise sebzedir."
  },
  {
    id: 4,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "Her kutuda yıldız sayısı bir artıyor. Sonraki kutuda kaç yıldız olmalı?",
    visual: "⭐   ⭐⭐   ⭐⭐⭐   ?",
    choices: ["⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐⭐"],
    answer: 2,
    explanation: "Kutulardaki yıldızlar 1, 2, 3 diye artıyor. Sıradaki kutuda 4 yıldız olmalı."
  },
  {
    id: 5,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Biraz düşün",
    prompt: "Mina, Ece'den uzun. Ece de Can'dan uzun. En kısa olan kim?",
    visual: "",
    choices: ["Mina", "Ece", "Can", "Hepsi aynı boyda"],
    answer: 2,
    explanation: "Mina > Ece > Can. Bu yüzden en kısa olan Can."
  },
  {
    id: 6,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Biraz düşün",
    prompt: "Ok her adımda çeyrek tur dönüyor. Sıradaki okun yönü ne olmalı?",
    visual: "↑   →   ↓   ?",
    choices: ["↑", "→", "↓", "←"],
    answer: 3,
    explanation: "Ok her seferinde saat yönünde çeyrek tur dönüyor: yukarı, sağ, aşağı, sol."
  },
  {
    id: 7,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Biraz düşün",
    prompt: "Kutuda 3 mavi boncuk ve 2 kırmızı boncuk var. Kutuda toplam kaç boncuk var?",
    visual: "🔵 🔵 🔵   🔴 🔴",
    choices: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "3 mavi boncuk ile 2 kırmızı boncuğu toplarsak 5 boncuk eder."
  },
  {
    id: 8,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Sayılar üçer artıyor. Sıradaki sayı hangisi?",
    visual: "5   ·   8   ·   11   ·   ?",
    choices: ["12", "13", "14", "15"],
    answer: 2,
    explanation: "Her sayıya 3 ekliyoruz: 5, 8, 11 ve sonra 14."
  },
  {
    id: 9,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Dikkatli düşün",
    prompt: "Bir sepette 2 elma var. Her elmanın yanında 1 armut duruyor. Sepette toplam kaç meyve var?",
    visual: "🍎 + 🍐     🍎 + 🍐",
    choices: ["2", "3", "4", "6"],
    answer: 2,
    explanation: "İki elmanın yanında birer armut var: 2 elma + 2 armut = 4 meyve."
  },
  {
    id: 10,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Dikkatli düşün",
    prompt: "Daire ve üçgen sırayla geliyor. Soru işaretinin yerine hangi şekil gelmeli?",
    visual: "🔵   🔺   🔴   🔻   🔵   ?",
    choices: ["🔵", "🔺", "🔴", "🔻"],
    answer: 1,
    explanation: "Mavi daireden sonra turuncu üçgen geliyor. Sonra renk değişse de sıra aynı şekilde devam ediyor."
  },
  {
    id: 11,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Dikkatli düşün",
    prompt: "Kuş yuvada yaşar. Balık nerede yaşar?",
    visual: "🐦  →  🪺       🐟  →  ?",
    choices: ["Ağaçta", "Suda", "Toprakta", "Gökyüzünde"],
    answer: 1,
    explanation: "Kuşun yuvası olduğu gibi, balık da suda yaşar."
  },
  {
    id: 12,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Dikkatli düşün",
    prompt: "Bir yarışta Deniz, Arda'dan önce; Arda da Selin'den önce bitirdi. Yarışı ikinci kim bitirdi?",
    visual: "🏁   1. ?   ·   2. ?   ·   3. ?",
    choices: ["Deniz", "Arda", "Selin", "Bilinemez"],
    answer: 1,
    explanation: "Sıralama Deniz, Arda, Selin şeklindedir. İkinci sırada Arda var."
  },
  {
    id: 13,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Zihin açılıyor",
    prompt: "Şekiller daire ve üçgen olarak sırayla geliyor. Soru işaretinin yerine hangisi gelmeli?",
    visual: "🔵  🔺  🔴  🔻  🔵  ?",
    choices: ["🔵", "🔺", "🔴", "🔻"],
    answer: 1,
    explanation: "Daire ve üçgen sırayla geliyor. Mavi daireden sonra üçgen gelmeli."
  },
  {
    id: 14,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Zihin açılıyor",
    prompt: "Sayılar üçer artıyor. Boş yere hangi sayı gelmeli?",
    visual: "4   ·   7   ·   10   ·   13   ·   ?",
    choices: ["14", "15", "16", "17"],
    answer: 2,
    explanation: "Her adımda 3 ekliyoruz. 13'ten sonra 16 gelir."
  },
  {
    id: 15,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Zihin açılıyor",
    prompt: "Sarı ev, mavi evin solunda. Mavi ev de kırmızı evin solunda. Ortadaki ev hangisi?",
    visual: "🟨  🟦  🟥",
    choices: ["Sarı ev", "Mavi ev", "Kırmızı ev", "Bilinemez"],
    answer: 1,
    explanation: "Soldan sağa sarı, mavi, kırmızı evler sıralanıyor. Ortada mavi ev var."
  },
  {
    id: 16,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Zihin açılıyor",
    prompt: "Duru'nun çantasında 2 kalem, 1 silgi ve 3 boya var. Kalemlerle silgilerin toplamı kaç?",
    visual: "✏️ ✏️   🧽   🖍️ 🖍️ 🖍️",
    choices: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "2 kalem ve 1 silgiyi sayarsak toplam 3 eşya eder."
  },
  {
    id: 17,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Dikkatli düşün",
    prompt: "Önce 1, sonra 2 artarak ilerleyen sayı dizisini tamamla.",
    visual: "2   ·   3   ·   5   ·   6   ·   8   ·   ?",
    choices: ["9", "10", "11", "12"],
    answer: 0,
    explanation: "Artışlar sırayla 1 ve 2: 2'den 3'e +1, 3'ten 5'e +2. 8'den sonra +1 ile 9 gelir."
  },
  {
    id: 18,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Biraz düşün",
    prompt: "Robot önce yukarı bakıyor, sola dönüyor, sonra sağa dönüyor. En son hangi yöne bakar?",
    visual: "↑   → sola dön   → sağa dön   →   ?",
    choices: ["↑ Yukarı", "→ Sağa", "↓ Aşağı", "← Sola"],
    answer: 0,
    explanation: "Yukarı bakan robot sola dönünce sola, sonra sağa dönünce yeniden yukarı bakar."
  },
  {
    id: 19,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Kolay",
    prompt: "Bir üçgenin 3 köşesi, bir karenin 4 köşesi var. İkisinin toplam kaç köşesi var?",
    visual: "🔺  +  🟦",
    choices: ["6", "7", "8", "9"],
    answer: 1,
    explanation: "Üçgenin 3, karenin 4 köşesi var. 3 + 4 = 7."
  },
  {
    id: 20,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Bu dizide kaç tane üçgen şekil var?",
    visual: "🔺  ⚪  🔺  🟦  ⚪  🔺",
    choices: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Dizide başta, ortada ve sonda olmak üzere 3 üçgen var."
  },
  {
    id: 21,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Bir sayının 2 fazlası 11 ise bu sayı kaçtır?",
    visual: "□  +  2  =  11",
    choices: ["7", "8", "9", "10"],
    answer: 2,
    explanation: "11'den 2 çıkarırsak 9 kalır. Aradığımız sayı 9."
  },
  {
    id: 22,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Kutuda 3 kırmızı ve 2 mavi boncuk var. 2 mavi boncuk daha eklenirse hangi renkten daha çok olur?",
    visual: "🔴 🔴 🔴   🔵 🔵   +   🔵 🔵",
    choices: ["Kırmızı", "Mavi", "İkisi eşit", "Bilinemez"],
    answer: 1,
    explanation: "Mavi boncuklar 2 + 2 = 4 olur. 4 mavi, 3 kırmızıdan fazladır."
  },
  {
    id: 23,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Kolay",
    prompt: "Kuş uçar, balık yüzer. Tavşan en çok hangi hareketiyle bilinir?",
    visual: "🐦  →  UÇAR      🐟  →  YÜZER      🐇  →  ?",
    choices: ["Zıplar", "Yüzer", "Uçar", "Sürünür"],
    answer: 0,
    explanation: "Kuş uçmasıyla, balık yüzmesiyle bilinir. Tavşan da zıplar."
  },
  {
    id: 24,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Mert'in 8 bilyesi var. 3 bilyesini arkadaşına veriyor, sonra 2 bilye kazanıyor. Kaç bilyesi olur?",
    visual: "8  −  3  +  2  =  ?",
    choices: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "Önce 8 − 3 = 5. Sonra 5 + 2 = 7 bilyesi olur."
  },
  {
    id: 25,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "İki yeşil daireden sonra bir mavi kare geliyor. Diziyi tamamla.",
    visual: "🟢  🟢  🟦  🟢  🟢  ?",
    choices: ["🟢", "🟦", "🔺", "🔴"],
    answer: 1,
    explanation: "Her grupta iki yeşil daire ve ardından bir mavi kare var."
  },
  {
    id: 26,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Dikkatli düşün",
    prompt: "Sayılar sırayla 2, 2 ve 3 artıyor. Sıradaki sayı hangisi?",
    visual: "1   ·   3   ·   5   ·   8   ·   10   ·   12   ·   ?",
    choices: ["13", "14", "15", "16"],
    answer: 2,
    explanation: "Artışlar +2, +2, +3 diye tekrar ediyor. 12'den sonra 3 ekleyip 15 buluruz."
  },
  {
    id: 27,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Aşağıdaki sırada kaç tane daire var?",
    visual: "⚪  🔺  🔵  🟦  🔺  ⚪  🔶",
    choices: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Beyaz, mavi ve sarı daire olmak üzere toplam 3 daire var."
  },
  {
    id: 28,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Kolay",
    prompt: "Bütün laleler çiçektir. Bahçedeki bitki bir lale. Bu bitki nedir?",
    visual: "🌷  →  ?",
    choices: ["Bir çiçek", "Bir ağaç", "Bir sebze", "Bir meyve"],
    answer: 0,
    explanation: "Lalelerin hepsi çiçektir. Bu yüzden bahçedeki lale de bir çiçektir."
  },
  {
    id: 29,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "Oklar sağa ve sola sırayla bakıyor. Sonraki okun yönü hangisi?",
    visual: "→   ·   ←   ·   →   ·   ?",
    choices: ["↑", "←", "→", "↓"],
    answer: 1,
    explanation: "Sağa ve sola bakan oklar sırayla tekrar ediyor. Sırada sola bakan ok var."
  },
  {
    id: 30,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Her yıldız 2 puan, her daire 3 puan. İki yıldız ve bir daire kaç puan eder?",
    visual: "⭐ = 2 puan     🔵 = 3 puan     ⭐ ⭐ 🔵 = ?",
    choices: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "İki yıldız 2 + 2 = 4 puan, bir daire 3 puan eder. Toplam 7 puan."
  },
  {
    id: 31,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Kolay",
    prompt: "Sayılar her adımda 10 azalıyor. Eksik sayı hangisi?",
    visual: "92   ·   82   ·   72   ·   ?   ·   52   ·   42",
    choices: ["56", "60", "62", "64"],
    answer: 2,
    explanation: "Her sayıdan 10 çıkarılıyor. 72'den sonra 62 gelir."
  },
  {
    id: 32,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Dikkatli düşün",
    prompt: "Pazartesi, salı ve çarşamba günlerinde üç farklı kulüp var: müzik, resim ve satranç. Satranç çarşamba. Müzik, resimden önce. Salı hangi kulüp var?",
    visual: "Pazartesi  ·  Salı  ·  Çarşamba",
    choices: ["Satranç", "Resim", "Müzik", "Bilinemez"],
    answer: 1,
    explanation: "Satranç çarşamba. Müzik resimden önce olacağı için pazartesi müzik, salı resim olur."
  },
  {
    id: 33,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Biraz düşün",
    prompt: "İlk şekil değişirken rengi aynı kalıyor. Yeşil daire hangi şekle dönüşmeli?",
    visual: "🔵 Daire  →  🔺 Üçgen\n🟢 Daire  →  ?",
    choices: ["Yeşil daire", "Yeşil üçgen", "Kırmızı üçgen", "Yeşil kare"],
    answer: 1,
    explanation: "Daire üçgene dönüşüyor, renk değişmiyor. Yeşil daire yeşil üçgen olur."
  },
  {
    id: 34,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Büyük meydan okuma",
    prompt: "Bu küp açınımı katlanınca mavi yüzün karşısında hangi renk olur?",
    cubeNet: [
      { row: 1, column: 2, label: "Kırmızı", color: "#f27b72" },
      { row: 2, column: 1, label: "Mavi", color: "#8bbcf3" },
      { row: 2, column: 2, label: "Sarı", color: "#ffe28a" },
      { row: 2, column: 3, label: "Yeşil", color: "#9bd99b" },
      { row: 2, column: 4, label: "Mor", color: "#c7a8ec" },
      { row: 3, column: 2, label: "Turuncu", color: "#ffbd7d" }
    ],
    choices: ["Sarı", "Mavi", "Yeşil", "Mor"],
    answer: 2,
    explanation: "Küp katlanınca mavi ve yeşil yüzler birbirinin karşısında kalır."
  },
  {
    id: 35,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Bir elma 3 puan ediyor. Elma ile armut birlikte 5 puansa armut kaç puan eder?",
    visual: "🍎 + 🍐 = 5 puan\n🍎 = 3 puan\n🍐 = ?",
    choices: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Toplam 5 puandan elmanın 3 puanını çıkarırız. Armut 2 puandır."
  },
  {
    id: 36,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Kolay",
    prompt: "Ok dikey aynada yansıtılırsa görüntüsü hangi yöne bakar?",
    visual: "↗   │   ?",
    choices: ["↗", "↙", "↖", "↘"],
    answer: 2,
    explanation: "Dikey aynada sağ ve sol yer değiştirir. Sağa-yukarı bakan ok sola-yukarı bakar."
  },
  {
    id: 37,
    category: "hafıza",
    categoryLabel: "Hafıza",
    difficulty: "Kolay",
    previewPrompt: "Resme dikkatlice bak. Hazır olduğunda alttaki düğmeye dokun.",
    memoryQuestion: "Az önceki resimde hangi içecek vardı?",
    visual: "🥛   🍪   🧸   🍋",
    choices: ["Süt", "Su", "Limonata", "Çay"],
    answer: 0,
    explanation: "Resimde bir bardak süt vardı."
  },
  {
    id: 38,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Dikkatli düşün",
    prompt: "Robot C3 karesinde başlıyor. Her oka göre bir kare ilerlerse nerede durur?",
    routeGrid: {
      rows: 5,
      columns: 5,
      startRow: 2,
      startColumn: 2,
      moves: ["→", "↑", "→", "↑"]
    },
    choices: ["A5", "B5", "A4", "C5"],
    answer: 0,
    explanation: "C3'ten sağa, yukarı, sağa ve yukarı gider. Son konumu A5 olur."
  },
  {
    id: 39,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Biraz düşün",
    prompt: "Her kule yukarıdan bakınca tek kare görünür. Tepeden bakışta kaç renkli kare olur?",
    stackGrid: [
      [{ color: "#75a7ee", height: 2 }, { color: "#f17c72", height: 1 }, null],
      [{ color: "#ffd166", height: 3 }, { color: "#78c58a", height: 2 }, { color: "#b58be0", height: 1 }]
    ],
    choices: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "Kulelerin yükseklikleri farklı olsa da tepeden her kule bir kare görünür. Beş kule var."
  },
  {
    id: 40,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Dikkatli düşün",
    prompt: "Her satırda ve sütunda mavi daire, kırmızı üçgen ve sarı kare birer kez bulunuyor. Boş yere hangisi gelmeli?",
    matrixGrid: [
      ["🔵", "🔺", "🟨"],
      ["🔺", "🟨", "🔵"],
      ["🟨", "🔵", "?"]
    ],
    choices: ["🔵 Mavi daire", "🔺 Kırmızı üçgen", "🟨 Sarı kare", "🟩 Yeşil kare"],
    answer: 1,
    explanation: "Son satırda sarı kare ve mavi daire var; eksik olan kırmızı üçgendir."
  }
];

questions.forEach((question) => {
  question.grade = 2;
});

questions.push(
  {
    id: 41,
    grade: 1,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "Şekiller bir daire, sonra bir kare olarak sıralanıyor. Sırada hangisi olmalı?",
    visual: "⚪  🟦  ⚪  🟦  ?",
    choices: ["⚪", "🟦", "🔺", "⭐"],
    answer: 0,
    explanation: "Daire ve kare sırayla tekrar ediyor. Sırada daire var."
  },
  {
    id: 42,
    grade: 1,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Kolay",
    prompt: "Sayılar birer artıyor. Eksik sayı hangisi?",
    visual: "1  ·  2  ·  3  ·  ?",
    choices: ["3", "4", "5", "6"],
    answer: 1,
    explanation: "1'den sonra 2, sonra 3 gelir. Bir sonraki sayı 4'tür."
  },
  {
    id: 43,
    grade: 1,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Hangisi diğerlerinden farklıdır?",
    visual: "🐱   🐶   🐰   🚲",
    choices: ["Kedi", "Köpek", "Tavşan", "Bisiklet"],
    answer: 3,
    explanation: "Kedi, köpek ve tavşan canlıdır. Bisiklet bir eşyadır."
  },
  {
    id: 44,
    grade: 1,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Kolay",
    prompt: "Kuş uçmak için kanatlarını kullanır. Balık suda hangi organıyla ilerler?",
    visual: "🐦  →  kanat\n🐟  →  ?",
    choices: ["Yüzgeç", "Boynuz", "Pati", "Gaga"],
    answer: 0,
    explanation: "Balık suda yüzgeçleriyle ilerler."
  },
  {
    id: 45,
    grade: 1,
    category: "hafıza",
    categoryLabel: "Hafıza",
    difficulty: "Biraz düşün",
    previewPrompt: "Resimdeki eşyaları aklında tut. Hazır olunca devam et.",
    memoryQuestion: "Resimde hangi taşıt vardı?",
    visual: "🍎   🚲   🧸   🍋",
    choices: ["Bisiklet", "Araba", "Otobüs", "Uçak"],
    answer: 0,
    explanation: "Resimde bir bisiklet vardı."
  },
  {
    id: 46,
    grade: 1,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Biraz düşün",
    prompt: "Oklar her adımda bir kez dönüyor. Sıradaki okun yönü hangisi?",
    visual: "↑  →  ↓  ?",
    choices: ["↑", "→", "↓", "←"],
    answer: 3,
    explanation: "Oklar saat yönünde çeyrek tur dönüyor. Aşağıdan sonra sola bakar."
  },
  {
    id: 47,
    grade: 1,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Biraz düşün",
    prompt: "Sepette 4 elma vardı. 2 elma daha koyduk. Şimdi kaç elma var?",
    visual: "🍎 🍎 🍎 🍎  +  🍎 🍎",
    choices: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "Dört elmaya iki elma eklersek toplam altı elma olur."
  },
  {
    id: 48,
    grade: 1,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Biraz düşün",
    prompt: "Dizide kaç tane yıldız var?",
    visual: "⭐  ⚪  ⭐  🔺  ⭐",
    choices: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Başta, ortada ve sonda olmak üzere üç yıldız var."
  },
  {
    id: 49,
    grade: 1,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Biraz düşün",
    prompt: "Mavi top kutunun içinde. Kırmızı top kutunun dışında. Kutunun içindeki top hangisi?",
    visual: "📦 (🔵)     🔴",
    choices: ["Mavi top", "Kırmızı top", "İkisi de", "Hiçbiri"],
    answer: 0,
    explanation: "İpucunda mavi topun kutunun içinde olduğu söyleniyor."
  },
  {
    id: 50,
    grade: 1,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Biraz düşün",
    prompt: "Dizide hangi şekilden daha çok var?",
    visual: "⭐  ⚪  ⭐  🔺  ⭐",
    choices: ["Yıldız", "Daire", "Üçgen", "Kare"],
    answer: 0,
    explanation: "Üç yıldız, bir daire ve bir üçgen var. En çok yıldız bulunuyor."
  },
  {
    id: 51,
    grade: 3,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Dikkatli düşün",
    prompt: "Sayı dizisi her adımda 3 artıyor. Sıradaki sayı hangisi?",
    visual: "4  ·  7  ·  10  ·  13  ·  ?",
    choices: ["15", "16", "17", "18"],
    answer: 1,
    explanation: "Her sayıya 3 ekleniyor. 13 + 3 = 16."
  },
  {
    id: 52,
    grade: 3,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Dikkatli düşün",
    prompt: "Her satırda şekiller sırayla yer değiştiriyor. Boş yere hangisi gelmeli?",
    matrixGrid: [
      ["⚪", "🔺", "🟦"],
      ["🔺", "🟦", "⚪"],
      ["🟦", "⚪", "?"]
    ],
    choices: ["⚪ Daire", "🔺 Üçgen", "🟦 Kare", "⭐ Yıldız"],
    answer: 1,
    explanation: "Her satırda daire, üçgen ve kare birer kez bulunur. Eksik olan üçgendir."
  },
  {
    id: 53,
    grade: 3,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Dikkatli düşün",
    prompt: "Eldiven eli sarar. Çorap hangi bölümü sarar?",
    visual: "🧤  →  el\n🧦  →  ?",
    choices: ["Baş", "Ayak", "Diz", "Omuz"],
    answer: 1,
    explanation: "Eldiven ele giyilir, çorap ayağa giyilir."
  },
  {
    id: 54,
    grade: 3,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Dikkatli düşün",
    prompt: "Ece, Ali'den önce geldi. Ali de Duru'dan önce geldi. İkinci sırada kim var?",
    visual: "🏁  1. ?  ·  2. ?  ·  3. ?",
    choices: ["Ece", "Ali", "Duru", "Bilinemez"],
    answer: 1,
    explanation: "Sıralama Ece, Ali, Duru şeklindedir. İkinci sırada Ali bulunur."
  },
  {
    id: 55,
    grade: 3,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Dikkatli düşün",
    prompt: "Her yıldız 3 puansa 4 yıldız kaç puan eder?",
    visual: "⭐ = 3 puan\n⭐ ⭐ ⭐ ⭐ = ?",
    choices: ["7", "9", "12", "15"],
    answer: 2,
    explanation: "Dört yıldızın puanı 3 + 3 + 3 + 3 = 12 eder."
  },
  {
    id: 56,
    grade: 3,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Dikkatli düşün",
    prompt: "Ok dikey aynada yansıtılırsa hangi yöne bakar?",
    visual: "↘  │  ?",
    choices: ["↘", "↙", "↗", "↖"],
    answer: 1,
    explanation: "Dikey aynada sağ ve sol yer değiştirir. Ok sola ve aşağıya bakar."
  },
  {
    id: 57,
    grade: 3,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "İki üçgenden sonra bir daire geliyor. Sıradaki şekil hangisi?",
    visual: "🔺  🔺  ⚪  🔺  🔺  ?",
    choices: ["🔺", "⚪", "🟦", "⭐"],
    answer: 1,
    explanation: "Her grupta iki üçgenden sonra bir daire geliyor."
  },
  {
    id: 58,
    grade: 3,
    category: "hafıza",
    categoryLabel: "Hafıza",
    difficulty: "Biraz düşün",
    previewPrompt: "Sıradaki nesneleri dikkatlice incele. Hazır olunca devam et.",
    memoryQuestion: "Yıldızdan hemen sonra hangi nesne geliyordu?",
    visual: "🍐   ⭐   🚲   🐟   🔑",
    choices: ["Bisiklet", "Balık", "Armut", "Anahtar"],
    answer: 0,
    explanation: "Yıldızın hemen ardından bisiklet geliyordu."
  },
  {
    id: 59,
    grade: 3,
    category: "dikkat",
    categoryLabel: "Dikkat ve hafıza",
    difficulty: "Kolay",
    prompt: "Aşağıdaki dizide toplam kaç üçgen var?",
    visual: "🔺  ⚪  🔻  🟦  🔺  🔶  🔺",
    choices: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Yukarı ya da aşağı bakan üçgenleri sayınca toplam üç tane vardır."
  },
  {
    id: 60,
    grade: 3,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Kolay",
    prompt: "Bütün güller çiçektir. Vazodaki bitki bir güldür. Bu bitki kesinlikle nedir?",
    visual: "🌹  →  ?",
    choices: ["Çiçek", "Ağaç", "Sebze", "Meyve"],
    answer: 0,
    explanation: "Bütün güller çiçek olduğuna göre vazodaki gül de çiçektir."
  },
  {
    id: 61,
    grade: 4,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Dikkatli düşün",
    prompt: "Artışlar sırayla 4 ve 2 olarak tekrar ediyor. Sıradaki sayı nedir?",
    visual: "3  ·  7  ·  9  ·  13  ·  15  ·  ?",
    choices: ["17", "18", "19", "20"],
    answer: 2,
    explanation: "Artışlar +4, +2 diye tekrar ediyor. 15'e 4 ekleyince 19 olur."
  },
  {
    id: 62,
    grade: 4,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Biraz düşün",
    prompt: "Her satırda oklar çeyrek tur dönüyor. Boş yere hangi yön gelmeli?",
    matrixGrid: [
      ["↑", "→", "↓"],
      ["→", "↓", "←"],
      ["↓", "←", "?"]
    ],
    choices: ["↑ Yukarı", "→ Sağa", "↓ Aşağı", "← Sola"],
    answer: 0,
    explanation: "Oklar her satırda saat yönünde çeyrek tur dönüyor. Eksik yön yukarıdır."
  },
  {
    id: 63,
    grade: 4,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Biraz düşün",
    prompt: "Kod anahtarına göre 2-1-3 sıralaması hangi şekilleri gösterir?",
    visual: "1 = ⚪   2 = 🔺   3 = 🟦\nKod: 2  ·  1  ·  3",
    choices: ["🔺  ⚪  🟦", "⚪  🔺  🟦", "🟦  ⚪  🔺", "🔺  🟦  ⚪"],
    answer: 0,
    explanation: "2 üçgeni, 1 daireyi, 3 kareyi gösterir. Sıra üçgen, daire, karedir."
  },
  {
    id: 64,
    grade: 4,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Dikkatli düşün",
    prompt: "Küp açınımı katlanınca mavi yüzün karşısında hangi renk olur?",
    cubeNet: [
      { row: 1, column: 2, label: "Turuncu", color: "#ffbd7d" },
      { row: 2, column: 1, label: "Mor", color: "#c7a8ec" },
      { row: 2, column: 2, label: "Mavi", color: "#8bbcf3" },
      { row: 2, column: 3, label: "Sarı", color: "#ffe28a" },
      { row: 2, column: 4, label: "Kırmızı", color: "#f27b72" },
      { row: 3, column: 2, label: "Yeşil", color: "#9bd99b" }
    ],
    choices: ["Mor", "Sarı", "Kırmızı", "Turuncu"],
    answer: 2,
    explanation: "Bu açınım katlandığında mavi ile kırmızı yüzler karşılıklı olur."
  },
  {
    id: 65,
    grade: 4,
    category: "algı",
    categoryLabel: "Görsel algı",
    difficulty: "Biraz düşün",
    prompt: "Robot D2 karesinde başlıyor. İzlediği yola göre hangi kareye ulaşır?",
    routeGrid: {
      rows: 5,
      columns: 5,
      startRow: 3,
      startColumn: 1,
      moves: ["↑", "→", "→", "↑"]
    },
    choices: ["B4", "B3", "A4", "C4"],
    answer: 0,
    explanation: "D2'den yukarı, sağa, sağa ve yukarı gider. Son karesi B4'tür."
  },
  {
    id: 66,
    grade: 4,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Biraz düşün",
    prompt: "Ekin, Ada'dan; Ada, Mert'ten; Mert de Sude'den uzundur. En kısa kimdir?",
    visual: "Ekin > Ada > Mert > Sude",
    choices: ["Ekin", "Ada", "Mert", "Sude"],
    answer: 3,
    explanation: "Boy sırası uzundan kısaya verilmiş. En kısa Sude'dir."
  },
  {
    id: 67,
    grade: 4,
    category: "sayı",
    categoryLabel: "Sayı ilişkileri",
    difficulty: "Kolay",
    prompt: "Bir yıldız 2 puan, bir daire 5 puan. Üç yıldız ve bir daire kaç puandır?",
    visual: "⭐ = 2   ⚪ = 5\n⭐ ⭐ ⭐ ⚪ = ?",
    choices: ["9", "10", "11", "12"],
    answer: 2,
    explanation: "Üç yıldız 6 puan, daire 5 puandır. Toplam 11 puan eder."
  },
  {
    id: 68,
    grade: 4,
    category: "hafıza",
    categoryLabel: "Hafıza",
    difficulty: "Biraz düşün",
    previewPrompt: "Sıradaki simgeleri aklında tut. Hazır olduğunda devam et.",
    memoryQuestion: "Balıktan hemen önce hangi simge vardı?",
    visual: "🔑   ⭐   🍋   🐟   🚲   🍐",
    choices: ["Limon", "Yıldız", "Anahtar", "Bisiklet"],
    answer: 0,
    explanation: "Balıktan hemen önce limon vardı."
  },
  {
    id: 69,
    grade: 4,
    category: "örüntü",
    categoryLabel: "Örüntü ve şekiller",
    difficulty: "Kolay",
    prompt: "Oklar her adımda çeyrek tur saat yönünde dönüyor. Beşinci ok hangi yöne bakar?",
    visual: "↑  →  ↓  ←  ?",
    choices: ["↑", "→", "↓", "←"],
    answer: 0,
    explanation: "Dört yön tamamlandıktan sonra sıra yeniden yukarı oku ile başlar."
  },
  {
    id: 70,
    grade: 4,
    category: "mantık",
    categoryLabel: "Mantık yürütme",
    difficulty: "Biraz düşün",
    prompt: "Kitap sayfalardan oluşur. Ağaçta aşağıdakilerden hangisi bulunur?",
    visual: "📖  →  sayfa\n🌳  →  ?",
    choices: ["Yaprak", "Sayfa", "Tekerlek", "Kanat"],
    answer: 0,
    explanation: "Sayfa kitabın bir parçası olduğu gibi yaprak da ağacın bir parçasıdır."
  }
);

const questionCategoryLabels = {
  örüntü: "Örüntü ve şekiller",
  sayı: "Sayı ilişkileri",
  dikkat: "Dikkat ve hafıza",
  mantık: "Mantık yürütme",
  algı: "Görsel algı",
  hafıza: "Hafıza",
  sözel: "Sözel akıl yürütme"
};
function q(id, grade, category, difficulty, prompt, visual, choices, answer, explanation, extra = {}) {
  return {
    id,
    grade,
    category,
    categoryLabel: questionCategoryLabels[category],
    difficulty,
    prompt,
    visual,
    choices,
    answer,
    explanation,
    ...extra
  };
}

questions.push(
  q(71, 2, "sayı", "Kolay", "Sayılar birer artıyor. Eksik sayı hangisi?", "14 · 15 · 16 · ?", ["16", "17", "18", "19"], 1, "16'dan sonra bir ekleyince 17 gelir."),
  q(72, 2, "örüntü", "Kolay", "Daire ve üçgen sırayla geliyor. Sıradaki şekil nedir?", "🟢  🔺  🔵  🔺  🟡  ?", ["🟢", "🔺", "🔵", "🟨"], 1, "Her daireden sonra bir üçgen geliyor."),
  q(73, 2, "dikkat", "Kolay", "Dizide kaç tane üçgen var?", "🔺  ⚪  🔺  🟦  🔺", ["2", "3", "4", "5"], 1, "Dizide üç tane üçgen bulunuyor."),
  q(74, 2, "mantık", "Kolay", "Diş fırçası dişleri temizler. Tarak ne için kullanılır?", "🪥 → dişler\n🪮 → ?", ["Saç", "Ayakkabı", "Tabak", "Kitap"], 0, "Tarak saçları düzeltmek için kullanılır."),
  q(75, 2, "sayı", "Kolay", "Hangi sayı diğerlerinden farklıdır?", "2  ·  4  ·  5  ·  6", ["2", "4", "5", "6"], 2, "2, 4 ve 6 çift sayıdır. 5 tek sayıdır."),
  q(76, 2, "hafıza", "Kolay", "Resimdeki nesneleri aklında tut. Hazır olduğunda devam et.", "🦋  🍎  🚗  ⭐", ["Araba", "Bisiklet", "Otobüs", "Tren"], 0, "Resimde bir araba vardı.", { previewPrompt: "Resimdeki nesneleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Resimde hangi taşıt vardı?" }),
  q(77, 2, "algı", "Kolay", "Her satırda daire ve üçgen var. Boş kutuya hangisi gelmeli?", "", ["⚪ Daire", "🔺 Üçgen", "🟦 Kare", "⭐ Yıldız"], 1, "İlk satırda daire ve üçgen var; ikinci satırda da aynı ikili tamamlanır.", { matrixGrid: [["⚪", "🔺"], ["🟦", "?"]] }),
  q(78, 2, "algı", "Kolay", "Robot B2 karesinden sağa, sonra aşağı ilerliyor. Nerede durur?", "", ["C3", "B3", "C2", "A3"], 0, "B2'den sağa B3'e, aşağı C3'e gider.", { routeGrid: { rows: 3, columns: 3, startRow: 1, startColumn: 1, moves: ["→", "↓"] } }),
  q(79, 2, "sayı", "Kolay", "Sepette 9 armut vardı. 3 tanesi yenirse kaç armut kalır?", "9 − 3 = ?", ["5", "6", "7", "8"], 1, "Dokuzdan üç çıkarınca altı kalır."),
  q(80, 2, "algı", "Kolay", "Ok dikey aynada yansıtılırsa hangi yönü gösterir?", "↗  │  ?", ["↗", "↙", "↖", "↘"], 2, "Dikey aynada sağ ve sol yer değiştirir; ok sola ve yukarı bakar."),
  q(81, 2, "sayı", "Biraz düşün", "Sayılar dörder artıyor. Sıradaki sayı hangisi?", "4 · 8 · 12 · 16 · ?", ["18", "19", "20", "22"], 2, "Her adımda 4 ekleniyor. 16 + 4 = 20."),
  q(82, 2, "örüntü", "Biraz düşün", "Büyük daire, küçük daire, kare sırası tekrar ediyor. Eksik şekil hangisi?", "🔵  ⚪  🟦  🔵  ⚪  ?", ["⚪", "🟦", "🔵", "🔺"], 1, "Her grupta büyük daire, küçük daire ve kare var."),
  q(83, 2, "mantık", "Biraz düşün", "Mert salı günü yüzmeye gidiyor. Yüzmeden bir gün sonra müzik dersi var. Müzik dersi hangi gün?", "Salı → yüzme\nBir gün sonra → ?", ["Pazartesi", "Salı", "Çarşamba", "Perşembe"], 2, "Salıdan bir gün sonrası çarşambadır."),
  q(84, 2, "dikkat", "Biraz düşün", "Hangisi meyve değildir?", "🍐  🍓  🥕  🍒", ["Armut", "Çilek", "Havuç", "Kiraz"], 2, "Havuç sebzedir; diğerleri meyvedir."),
  q(85, 2, "hafıza", "Biraz düşün", "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", "🧢  🐟  🍋  🚲  ⭐", ["Limon", "Yıldız", "Balık", "Bisiklet"], 0, "Balıktan hemen sonra limon geliyordu.", { previewPrompt: "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", memoryQuestion: "Balıktan hemen sonra hangi nesne geliyordu?" }),
  q(86, 2, "algı", "Biraz düşün", "Her sütunda daire, üçgen ve kare birer kez var. Boş yere ne gelmeli?", "", ["⚪ Daire", "🔺 Üçgen", "🟦 Kare", "⭐ Yıldız"], 0, "Son satırda üçgen ve kare var; eksik olan dairedir.", { matrixGrid: [["⚪", "🔺", "🟦"], ["🔺", "🟦", "⚪"], ["🟦", "⚪", "?"]] }),
  q(87, 2, "sayı", "Biraz düşün", "Bir kutuda 4 kırmızı, 3 mavi kalem var. Toplam kaç kalem var?", "4 + 3 = ?", ["6", "7", "8", "9"], 1, "Dört ile üçü toplarsak yedi kalem eder."),
  q(88, 2, "örüntü", "Biraz düşün", "Şekillerin rengi değişiyor ama sıra aynı kalıyor. Eksik olan nedir?", "🔺  ⚪  🟦  🔻  ⚫  ?", ["🔺", "⚪", "🟦", "⭐"], 2, "Sıra üçgen, daire, kare olarak tekrar ediyor."),
  q(89, 2, "mantık", "Biraz düşün", "Efe, Can'dan önce; Can da Ela'dan sonra sıraya girdi. Ortada kim var?", "Efe · Can · Ela", ["Efe", "Can", "Ela", "Bilinemez"], 1, "Sıralama Efe, Can, Ela şeklindedir. Ortada Can vardır."),
  q(90, 2, "algı", "Biraz düşün", "Robot C1 karesinden sağa, sağa, sonra yukarı gidiyor. Nerede durur?", "", ["B3", "C3", "B2", "A3"], 0, "C1'den iki kare sağa C3'e, sonra yukarı B3'e ulaşır.", { routeGrid: { rows: 4, columns: 4, startRow: 2, startColumn: 0, moves: ["→", "→", "↑"] } }),
  q(91, 2, "sayı", "Dikkatli düşün", "Sayılar her adımda 5 azalıyor. Eksik sayı hangisi?", "45 · 40 · 35 · ? · 25", ["28", "30", "32", "33"], 1, "35'ten 5 çıkarınca 30 gelir."),
  q(92, 2, "örüntü", "Dikkatli düşün", "Bir yıldızdan sonra iki daire geliyor. Sıradaki şekil hangisi?", "⭐  ⚪  ⚪  ⭐  ⚪  ⚪  ?", ["⭐", "⚪", "🔺", "🟦"], 0, "Yıldız ve iki daireden oluşan grup tekrar ediyor."),
  q(93, 2, "mantık", "Dikkatli düşün", "Arı kovanda yaşar. Karınca nerede yaşar?", "🐝 → kovan\n🐜 → ?", ["Yuva", "Ağaç dalı", "Suda", "Gökyüzünde"], 0, "Karıncalar yuvalarında yaşar."),
  q(94, 2, "dikkat", "Dikkatli düşün", "Hangisi diğerlerinden farklıdır?", "🚗  🚌  🚲  🍉", ["Araba", "Otobüs", "Bisiklet", "Karpuz"], 3, "İlk üçü taşıttır; karpuz bir yiyecektir."),
  q(95, 2, "hafıza", "Dikkatli düşün", "Resimdeki sırayı aklında tut. Hazır olunca devam et.", "🌙  🐢  🍓  🎈  🔔", ["Çilek", "Kaplumbağa", "Balon", "Ay"], 0, "Kırmızı çilek resimde ortadaydı.", { previewPrompt: "Resimdeki sırayı aklında tut. Hazır olunca devam et.", memoryQuestion: "Resimde ortada hangi nesne vardı?" }),
  q(96, 2, "algı", "Dikkatli düşün", "Her satırda oklar çeyrek tur dönüyor. Eksik yön hangisi?", "", ["↑ Yukarı", "→ Sağa", "↓ Aşağı", "← Sola"], 0, "Son satırda aşağı ve sola ok var; sıradaki yukarı oktur.", { matrixGrid: [["↑", "→", "↓"], ["→", "↓", "←"], ["↓", "←", "?"]] }),
  q(97, 2, "mantık", "Dikkatli düşün", "Kodda 1 daireyi, 2 üçgeni gösteriyor. 1-2-1 kodu hangisidir?", "1 = ⚪   2 = 🔺", ["⚪ 🔺 ⚪", "🔺 ⚪ 🔺", "⚪ ⚪ 🔺", "🔺 🔺 ⚪"], 0, "1 daire, 2 üçgen, 1 daire demektir."),
  q(98, 2, "sayı", "Dikkatli düşün", "Zeynep'in 12 boncuğu vardı. 4'ünü verdi, sonra 3 tane buldu. Kaç boncuğu oldu?", "12 − 4 + 3 = ?", ["9", "10", "11", "12"], 2, "Önce 12 − 4 = 8. Sonra 8 + 3 = 11."),
  q(99, 2, "algı", "Dikkatli düşün", "Her renkten birer şekil olması gerekiyor. Boş kutuya hangisi gelmeli?", "", ["🔵 Mavi daire", "🔺 Kırmızı üçgen", "🟨 Sarı kare", "🟩 Yeşil kare"], 1, "Her satırda ve sütunda mavi daire, kırmızı üçgen ve sarı kare birer kez bulunur. Eksik olan kırmızı üçgendir.", { matrixGrid: [["🔵", "🔺", "🟨"], ["🔺", "🟨", "🔵"], ["🟨", "🔵", "?"]] }),
  q(100, 2, "algı", "Dikkatli düşün", "Her kule tepeden bakınca tek kare görünür. Kaç kule var?", "", ["4", "5", "6", "7"], 1, "Yükseklikleri farklı olsa da dizilimde beş ayrı kule bulunuyor.", { stackGrid: [[{ color: "#75a7ee", height: 2 }, { color: "#f17c72", height: 1 }, null], [{ color: "#ffd166", height: 3 }, { color: "#78c58a", height: 2 }, { color: "#b58be0", height: 1 }]] })
);

questions.push(
  q(101, 2, "sayı", "Kolay", "Sayılar onar artıyor. Eksik sayı hangisi?", "20 · 30 · 40 · ?", ["45", "50", "55", "60"], 1, "Her adımda 10 eklenir. 40'tan sonra 50 gelir."),
  q(102, 2, "örüntü", "Kolay", "İki daireden sonra bir yıldız geliyor. Sıradaki şekil nedir?", "⚪ ⚪ ⭐ ⚪ ⚪ ?", ["⚪", "⭐", "🔺", "🟦"], 1, "Her grupta iki daireden sonra bir yıldız var."),
  q(103, 2, "dikkat", "Kolay", "Dizide kaç tane üçgen var?", "🔺 ⚪ 🟦 🔺 ⚪ 🔺", ["2", "3", "4", "5"], 1, "Üçgenleri sayınca toplam üç tane buluruz."),
  q(104, 2, "mantık", "Kolay", "Eldiven ele giyilir. Şapka nereye takılır?", "🧤 → el\n🧢 → ?", ["Baş", "Ayak", "Diz", "Omuz"], 0, "Eldiven ele, şapka başa takılır."),
  q(105, 2, "hafıza", "Kolay", "Resimdeki eşyaları aklında tut. Hazır olduğunda devam et.", "🍇 🧸 🚂 🌼", ["Üzüm", "Tren", "Kedi", "Çiçek"], 1, "Resimde bir tren vardı.", { previewPrompt: "Resimdeki eşyaları aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Resimde hangi taşıt vardı?" }),
  q(106, 2, "algı", "Kolay", "Her satırda daire ve kare birer kez bulunuyor. Boş yere ne gelmeli?", "", ["⚪ Daire", "🟦 Kare", "🔺 Üçgen", "⭐ Yıldız"], 0, "İkinci satırda kare var; eksik olan dairedir.", { matrixGrid: [["⚪", "🟦"], ["🟦", "?"]] }),
  q(107, 2, "algı", "Kolay", "Robot A1 karesinden sağa, sonra aşağı ilerliyor. Nerede durur?", "", ["B2", "A2", "B1", "C2"], 0, "A1'den sağa A2'ye, aşağı B2'ye gider.", { routeGrid: { rows: 3, columns: 3, startRow: 0, startColumn: 0, moves: ["→", "↓"] } }),
  q(108, 2, "sayı", "Kolay", "Kutuda 8 mavi ve 4 kırmızı boncuk var. Toplam kaç boncuk var?", "8 + 4 = ?", ["10", "11", "12", "13"], 2, "Sekiz boncuk ile dört boncuk toplam 12 eder."),
  q(109, 2, "dikkat", "Kolay", "Hangisi taşıt değildir?", "🚲 🚌 🚗 🍌", ["Bisiklet", "Otobüs", "Araba", "Muz"], 3, "İlk üçü taşıttır; muz bir meyvedir."),
  q(110, 2, "mantık", "Kolay", "Kalem yazı yazar. Makas ne yapar?", "✏️ → yazar\n✂️ → ?", ["Keser", "Siler", "Boyar", "Ölçer"], 0, "Makas kâğıt gibi şeyleri keser."),
  q(111, 2, "sayı", "Biraz düşün", "Sayılar beşer azalıyor. Eksik sayı hangisi?", "35 · 30 · 25 · ? · 15", ["18", "20", "22", "24"], 1, "25'ten 5 çıkarınca 20 kalır."),
  q(112, 2, "örüntü", "Biraz düşün", "Şekillerin rengi değişiyor, biçim sırası aynı kalıyor. Sıradaki şekil hangisi?", "🔵 🔺 🟦 🟢 🔻 ?", ["🟦", "🔺", "⚪", "⭐"], 0, "Sıra daire, üçgen, kare olarak tekrar eder; sırada kare vardır."),
  q(113, 2, "mantık", "Biraz düşün", "Mina, Ece'den önce; Ece de Arda'dan önce sıraya girdi. Ortada kim var?", "Mina · Ece · Arda", ["Mina", "Ece", "Arda", "Bilinemez"], 1, "Sıralamada Ece ortadadır."),
  q(114, 2, "dikkat", "Biraz düşün", "Bir kutuda 4 sarı, 3 yeşil kalem var. Sarı kalemler kaç tane fazladır?", "🟨 🟨 🟨 🟨   🟩 🟩 🟩", ["1", "2", "3", "7"], 0, "Dört sarıdan üç yeşili çıkarınca fark 1 olur."),
  q(115, 2, "hafıza", "Biraz düşün", "Sıradaki simgeleri aklında tut. Hazır olunca devam et.", "🐸 🍐 🎈 🧩 🐢", ["Kurbağa", "Armut", "Balon", "Kaplumbağa"], 2, "Armut ile yapbozun arasında balon vardı.", { previewPrompt: "Sıradaki simgeleri aklında tut. Hazır olunca devam et.", memoryQuestion: "Armut ile yapbozun arasında hangi simge vardı?" }),
  q(116, 2, "algı", "Biraz düşün", "Son satırda her şekilden birer tane olmalı. Boş yere hangisi gelmeli?", "", ["🔺 Üçgen", "⚪ Daire", "🟦 Kare", "⭐ Yıldız"], 0, "Son satırda daire ve kare var; eksik olan üçgendir.", { matrixGrid: [["🔺", "⚪", "🟦"], ["⚪", "🟦", "🔺"], ["🟦", "🔺", "?"]] }),
  q(117, 2, "sayı", "Biraz düşün", "Bir sayının 3 eksiği 9 ise sayı kaçtır?", "□ − 3 = 9", ["6", "10", "12", "13"], 2, "9'a 3 eklersek aradığımız sayı olan 12'yi buluruz."),
  q(118, 2, "mantık", "Biraz düşün", "Balık suda yaşar. Kuş nerede yuva yapar?", "🐟 → su\n🐦 → ?", ["Yuvada", "Denizde", "Mağarada", "Toprak altında"], 0, "Kuşlar yuvalarında yaşar ve yavrularını büyütür."),
  q(119, 2, "örüntü", "Biraz düşün", "Ok her adımda yarım tur dönüyor. Sıradaki yön hangisi?", "↑ ↓ ↑ ?", ["↑", "→", "↓", "←"], 2, "Yukarı ve aşağı yönleri sırayla tekrar ediyor; sırada aşağı var."),
  q(120, 2, "algı", "Biraz düşün", "Bir kule 3 blok, diğeri 2 blok yüksek. Hangisi daha yüksektir?", "🟦🟦🟦   🟥🟥", ["Mavi kule", "Kırmızı kule", "İkisi eşit", "Bilinemez"], 0, "Mavi kulede üç, kırmızı kulede iki blok var."),
  q(121, 2, "sayı", "Dikkatli düşün", "Sayılar önce 2, sonra 3 artıyor. Eksik sayı hangisi?", "4 · 6 · 9 · 11 · ?", ["12", "13", "14", "15"], 2, "Artışlar +2, +3 diye tekrar eder. 11'den sonra 3 eklenir."),
  q(122, 2, "örüntü", "Dikkatli düşün", "Önce küçük, sonra büyük daire geliyor; bu sıra tekrar ediyor. Sıradaki hangisi?", "⚪ 🔵 ⚪ 🔵 ?", ["⚪ Küçük daire", "🔵 Büyük daire", "🔺 Üçgen", "🟦 Kare"], 0, "Küçük ve büyük daire sırayla geliyor. Sırada küçük daire var."),
  q(123, 2, "mantık", "Dikkatli düşün", "Duru, Can'dan uzun. Can da Efe'den uzun. En uzun kimdir?", "Duru > Can > Efe", ["Duru", "Can", "Efe", "Hepsi eşit"], 0, "Boy sırasının en başında Duru var; en uzun odur."),
  q(124, 2, "dikkat", "Dikkatli düşün", "Dizide kaç tane mavi şekil var?", "🔵 🔺 🟦 🔵 🟨 🔵", ["2", "3", "4", "5"], 2, "İki mavi daire ve iki mavi kare olmak üzere dört mavi şekil var."),
  q(125, 2, "hafıza", "Dikkatli düşün", "Resimdeki sırayı aklında tut. Hazır olunca devam et.", "🪁 🍋 🐱 🎒 🌙", ["Uçurtma", "Limon", "Kedi", "Çanta"], 2, "Ortadaki nesne kediydi.", { previewPrompt: "Resimdeki sırayı aklında tut. Hazır olunca devam et.", memoryQuestion: "Resimde ortada hangi nesne vardı?" }),
  q(126, 2, "algı", "Dikkatli düşün", "Her satırda oklar bir adım dönüyor. Boş yere hangi ok gelmeli?", "", ["↑ Yukarı", "→ Sağa", "↓ Aşağı", "← Sola"], 0, "Oklar her satırda saat yönünde çeyrek tur dönüyor. Eksik ok yukarı bakar.", { matrixGrid: [["↑", "→", "↓"], ["→", "↓", "←"], ["↓", "←", "?"]] }),
  q(127, 2, "sayı", "Dikkatli düşün", "Ekin'in 15 çıkartması vardı. 6 tanesini verdi, sonra 4 tane kazandı. Kaç çıkartması oldu?", "15 − 6 + 4 = ?", ["11", "12", "13", "14"], 2, "15'ten 6 çıkınca 9 kalır; 4 ekleyince 13 olur."),
  q(128, 2, "mantık", "Dikkatli düşün", "Bütün kirazlar meyvedir. Sepetteki kırmızı yiyecek bir kiraz. Bu yiyecek nedir?", "🍒 → ?", ["Meyve", "Sebze", "Tahıl", "İçecek"], 0, "Kirazların hepsi meyvedir; sepetteki kiraz da meyvedir."),
  q(129, 2, "algı", "Dikkatli düşün", "Robot B2 karesinden sola, aşağı, sonra sağa ilerliyor. Nerede durur?", "", ["C2", "B1", "C1", "A2"], 0, "B2'den sola B1'e, aşağı C1'e, sağa C2'ye gider.", { routeGrid: { rows: 4, columns: 4, startRow: 1, startColumn: 1, moves: ["←", "↓", "→"] } }),
  q(130, 2, "sayı", "Dikkatli düşün", "Bir üçgen 4 puan, bir daire 2 puandır. İki üçgen ve bir daire kaç puan eder?", "🔺 = 4   ⚪ = 2", ["8", "9", "10", "12"], 2, "İki üçgen 8, bir daire 2 puan eder. Toplam 10 puandır.")
);

questions.push(
  q(131, 1, "sayı", "Kolay", "Sayılar birer artıyor. Sıradaki sayı hangisi?", "3 · 4 · 5 · ?", ["5", "6", "7", "8"], 1, "Beşten sonra altı gelir."),
  q(132, 1, "örüntü", "Kolay", "Daire ve yıldız sırayla geliyor. Sıradaki şekil hangisi?", "⚪ ⭐ ⚪ ?", ["⚪", "⭐", "🔺", "🟦"], 1, "Daireden sonra yıldız geliyor."),
  q(133, 1, "dikkat", "Kolay", "Dizide kaç tane kalp var?", "💛 ⭐ 💛 🔵 💛", ["1", "2", "3", "4"], 2, "Dizide üç sarı kalp var."),
  q(134, 1, "mantık", "Kolay", "Yağmur yağınca hangi eşyayı kullanırız?", "🌧️ → ?", ["Şemsiye", "Güneş gözlüğü", "Yelpaze", "Deniz topu"], 0, "Yağmurdan korunmak için şemsiye kullanırız."),
  q(135, 1, "hafıza", "Kolay", "Resimdeki eşyaları aklında tut. Hazır olduğunda devam et.", "🐶 🍎 🧸 🚲", ["Köpek", "Elma", "Bisiklet", "Ayı"], 2, "Resimde bir bisiklet vardı.", { previewPrompt: "Resimdeki eşyaları aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Resimde hangi taşıt vardı?" }),
  q(136, 1, "algı", "Kolay", "Boş kutuya hangi şekil gelmeli?", "", ["⚪ Daire", "🔺 Üçgen", "🟦 Kare", "⭐ Yıldız"], 1, "Şekiller daire, üçgen, daire, üçgen diye sıralanıyor.", { matrixGrid: [["⚪", "🔺"], ["⚪", "?"]] }),
  q(137, 1, "sayı", "Kolay", "Sepette 3 elma var. 2 elma daha koyarsak kaç elma olur?", "🍎🍎🍎 + 🍎🍎", ["4", "5", "6", "7"], 1, "Üç elmaya iki ekleyince beş elma olur."),
  q(138, 1, "dikkat", "Kolay", "Hangisi hayvan değildir?", "🐱 🐶 🐰 🚂", ["Kedi", "Köpek", "Tavşan", "Tren"], 3, "İlk üçü hayvandır; tren bir taşıttır."),
  q(139, 1, "mantık", "Kolay", "Ayakkabı ayağa giyilir. Eldiven nereye giyilir?", "👟 → ayak\n🧤 → ?", ["El", "Baş", "Boyun", "Diz"], 0, "Eldiven ellere giyilir."),
  q(140, 1, "örüntü", "Kolay", "Oklar sırayla yukarı ve aşağı bakıyor. Sonraki ok hangisi?", "↑ ↓ ↑ ?", ["↑", "→", "↓", "←"], 2, "Yukarı ve aşağı oklar sırayla tekrar ediyor."),
  q(141, 1, "sayı", "Biraz düşün", "Sayılar ikişer artıyor. Eksik sayı hangisi?", "2 · 4 · 6 · ?", ["7", "8", "9", "10"], 1, "Altıya iki ekleyince sekiz olur."),
  q(142, 1, "örüntü", "Biraz düşün", "Her grupta bir kare ve iki daire var. Sırada ne gelmeli?", "🟦 ⚪ ⚪ 🟦 ⚪ ?", ["⚪", "🟦", "⭐", "🔺"], 0, "Kareden sonra iki daire gelir; sırada ikinci daire var."),
  q(143, 1, "dikkat", "Biraz düşün", "Dizide kaç tane yıldız var?", "⭐ 🔵 ⭐ 🟨 ⭐ 🔺", ["2", "3", "4", "5"], 1, "Üç tane yıldız bulunuyor."),
  q(144, 1, "mantık", "Biraz düşün", "Kedi miyavlar. Köpek hangi sesi çıkarır?", "🐱 → miyav\n🐶 → ?", ["Hav", "Möö", "Cik cik", "Vırak"], 0, "Köpek havlar."),
  q(145, 1, "hafıza", "Biraz düşün", "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", "🍋 🐟 🎈 🧢", ["Limon", "Balık", "Balon", "Şapka"], 0, "Dizinin başında limon vardı.", { previewPrompt: "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", memoryQuestion: "Dizinin başında hangi nesne vardı?" }),
  q(146, 1, "algı", "Biraz düşün", "Her satırda bir yıldız ve bir daire olmalı. Eksik şekil hangisi?", "", ["⭐ Yıldız", "⚪ Daire", "🟦 Kare", "🔺 Üçgen"], 1, "İkinci satırda yıldız var; eksik olan dairedir.", { matrixGrid: [["⭐", "⚪"], ["⭐", "?"]] }),
  q(147, 1, "sayı", "Biraz düşün", "Mert'in 7 bilyesi vardı. 2 bilye verdi. Kaç bilyesi kaldı?", "7 − 2 = ?", ["4", "5", "6", "9"], 1, "Yediden iki çıkarınca beş kalır."),
  q(148, 1, "mantık", "Biraz düşün", "Balık suda yaşar. Tavşan nerede yaşar?", "🐟 → su\n🐰 → ?", ["Yuvada", "Denizde", "Gökyüzünde", "Ağaçta"], 0, "Tavşanlar yuvalarında yaşar."),
  q(149, 1, "algı", "Biraz düşün", "Robot A1 karesinden sağa bir kare gider. Nerede durur?", "", ["A2", "B1", "A3", "B2"], 0, "A1'in sağındaki kare A2'dir.", { routeGrid: { rows: 3, columns: 3, startRow: 0, startColumn: 0, moves: ["→"] } }),
  q(150, 1, "örüntü", "Biraz düşün", "Büyük daire ile küçük daire sırayla geliyor. Eksik şekil hangisi?", "🔵 ⚪ 🔵 ⚪ ?", ["🔵 Büyük daire", "⚪ Küçük daire", "🔺 Üçgen", "🟦 Kare"], 0, "Büyük ve küçük daire sırayla diziliyor; sırada büyük daire var."),
  q(151, 1, "sayı", "Dikkatli düşün", "Sayılar üçer artıyor. Eksik sayı hangisi?", "1 · 4 · 7 · ?", ["8", "9", "10", "11"], 2, "Yediye üç ekleyince on olur."),
  q(152, 1, "örüntü", "Dikkatli düşün", "Bir üçgen, iki kare sırası tekrar ediyor. Sıradaki şekil hangisi?", "🔺 🟦 🟦 🔺 🟦 ?", ["🔺", "🟦", "⚪", "⭐"], 1, "Üçgenden sonra iki kare gelir; bu grupta bir kare var, sırada ikinci kare var."),
  q(153, 1, "dikkat", "Dikkatli düşün", "Kaç tane daire görüyorsun?", "⚪ 🔺 🔵 ⭐ ⚪ 🟦", ["1", "2", "3", "4"], 2, "Beyaz, mavi ve beyaz olmak üzere üç daire var."),
  q(154, 1, "mantık", "Dikkatli düşün", "Mavi top kutunun içinde. Kırmızı top masada. Kutuda hangi top var?", "📦 (🔵)   🔴", ["Mavi top", "Kırmızı top", "İkisi de", "Hiçbiri"], 0, "Kutunun içinde gösterilen top mavidir."),
  q(155, 1, "hafıza", "Dikkatli düşün", "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", "🌙 🍓 🐢 🎁", ["Ay", "Çilek", "Kaplumbağa", "Hediye"], 2, "Çilekten sonra kaplumbağa geliyordu.", { previewPrompt: "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Çilekten sonra hangi nesne vardı?" }),
  q(156, 1, "algı", "Dikkatli düşün", "İlk sıradaki şeklin aynısı altta nerede bulunuyor?", "", ["A", "B", "C", "D"], 2, "Üstteki yıldızın altındaki eşleşme C seçeneğindeki yıldızdır.", { visual: "⭐        A) 🔺   B) ⚪   C) ⭐   D) 🟦" }),
  q(157, 1, "sayı", "Dikkatli düşün", "Bir tabağa 4 kurabiye koyduk, sonra 3 tane daha ekledik. Kaç kurabiye oldu?", "🍪🍪🍪🍪 + 🍪🍪🍪", ["6", "7", "8", "9"], 1, "Dört kurabiyeye üç ekleyince yedi olur."),
  q(158, 1, "mantık", "Dikkatli düşün", "Kuş uçar. Balık hangi hareketi yapar?", "🐦 → uçar\n🐟 → ?", ["Yüzer", "Zıplar", "Koşar", "Sürünür"], 0, "Balık suda yüzer."),
  q(159, 1, "algı", "Dikkatli düşün", "Dizide hangi renkten daha çok kare var?", "🟥 🟦 🟥 🟨 🟥", ["Kırmızı", "Mavi", "Sarı", "Hepsi eşit"], 0, "Üç kırmızı kare, bir mavi ve bir sarı kare var."),
  q(160, 1, "örüntü", "Dikkatli düşün", "Ok her seferinde sağa dönüyor. Eksik yön hangisi?", "↑ → ↓ ?", ["↑", "→", "↓", "←"], 3, "Saat yönünde dönüşte aşağıdan sonra sola bakar.")
);

questions.push(
  q(161, 3, "sayı", "Kolay", "Sayılar dörder artıyor. Sıradaki sayı hangisi?", "8 · 12 · 16 · ?", ["18", "20", "22", "24"], 1, "Her adımda 4 eklenir; sıradaki sayı 20'dir."),
  q(162, 3, "örüntü", "Kolay", "Üçgen, daire, kare sırası tekrar ediyor. Eksik şekil hangisi?", "🔺 ⚪ 🟦 🔺 ⚪ ?", ["🔺", "⚪", "🟦", "⭐"], 2, "Sıra üçgen, daire, kare şeklinde tekrar eder."),
  q(163, 3, "dikkat", "Kolay", "Dizide kaç tane mavi şekil var?", "🔵 🔺 🟦 ⚪ 🔵", ["1", "2", "3", "4"], 2, "İki mavi daire ve bir mavi kare olmak üzere üç tane var."),
  q(164, 3, "mantık", "Kolay", "Termometre sıcaklığı ölçer. Cetvel neyi ölçer?", "🌡️ → sıcaklık\n📏 → ?", ["Uzunluk", "Ağırlık", "Zaman", "Ses"], 0, "Cetvel uzunluğu ölçmek için kullanılır."),
  q(165, 3, "hafıza", "Kolay", "Simgeleri aklında tut. Hazır olduğunda devam et.", "🪁 🐟 🍋 🔑", ["Uçurtma", "Balık", "Limon", "Anahtar"], 2, "Sırada bir limon vardı.", { previewPrompt: "Simgeleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Hangi meyve gösterilmişti?" }),
  q(166, 3, "algı", "Kolay", "Her satırda ay ve yıldız birer kez bulunuyor. Boş yere ne gelmeli?", "", ["🌙 Ay", "⭐ Yıldız", "☀️ Güneş", "☁️ Bulut"], 0, "İkinci satırda yıldız var; eksik olan aydır.", { matrixGrid: [["🌙", "⭐"], ["⭐", "?"]] }),
  q(167, 3, "sayı", "Kolay", "Bir kutuda 12 kalem var. 5 kalem çıkarılırsa kaç kalem kalır?", "12 − 5 = ?", ["6", "7", "8", "9"], 1, "12'den 5 çıkarınca 7 kalır."),
  q(168, 3, "mantık", "Kolay", "Arı bal yapar. İpek böceği ne üretir?", "🐝 → bal\n🐛 → ?", ["İpek", "Süt", "Yün", "Kâğıt"], 0, "İpek böceği kozasından ipek elde edilir."),
  q(169, 3, "örüntü", "Kolay", "Oklar her adımda çeyrek tur dönüyor. Sıradaki yön hangisi?", "→ ↓ ← ?", ["↑", "→", "↓", "←"], 0, "Sola bakan oktan sonra yukarı bakan ok gelir."),
  q(170, 3, "dikkat", "Kolay", "Hangisi diğerlerinden farklı gruptadır?", "🪑 🛏️ 🛋️ 🍇", ["Sandalye", "Yatak", "Koltuk", "Üzüm"], 3, "İlk üçü mobilyadır; üzüm meyvedir."),
  q(171, 3, "sayı", "Biraz düşün", "Sayılar sırayla 2 ve 4 artıyor. Eksik sayı hangisi?", "3 · 5 · 9 · 11 · ?", ["13", "14", "15", "16"], 2, "Artışlar +2, +4 diye tekrar eder. 11'den sonra 4 eklenir."),
  q(172, 3, "örüntü", "Biraz düşün", "Bir büyük kareden sonra iki küçük kare geliyor. Sıradaki şekil hangisi?", "🟦 ▪️ ▪️ 🟦 ▪️ ?", ["🟦 Büyük kare", "▪️ Küçük kare", "⚪ Daire", "🔺 Üçgen"], 1, "Her grupta büyük kareden sonra iki küçük kare gelir."),
  q(173, 3, "mantık", "Biraz düşün", "Ada, Ekin'den kısa. Ekin de Mert'ten kısa. En uzun kimdir?", "Ada < Ekin < Mert", ["Ada", "Ekin", "Mert", "Bilinemez"], 2, "Boy sırasının en uzunundaki kişi Mert'tir."),
  q(174, 3, "dikkat", "Biraz düşün", "Dizide kaç tane çift sayı var?", "3 · 8 · 11 · 14 · 17 · 20", ["1", "2", "3", "4"], 2, "8, 14 ve 20 çift sayılardır; toplam üç tane."),
  q(175, 3, "hafıza", "Biraz düşün", "Simgeleri sırayla aklında tut. Hazır olunca devam et.", "🐢 ⭐ 🍐 🎈 🧤", ["Yıldız", "Armut", "Balon", "Eldiven"], 2, "Armut ile eldiven arasında balon vardı.", { previewPrompt: "Simgeleri sırayla aklında tut. Hazır olunca devam et.", memoryQuestion: "Armut ile eldiven arasında hangi simge vardı?" }),
  q(176, 3, "algı", "Biraz düşün", "Her satırda şekiller yer değiştiriyor. Eksik şekil hangisi?", "", ["⚪ Daire", "🔺 Üçgen", "🟦 Kare", "⭐ Yıldız"], 0, "Her satırda daire, üçgen ve kare birer kez var; eksik olan dairedir.", { matrixGrid: [["⚪", "🔺", "🟦"], ["🔺", "🟦", "⚪"], ["🟦", "?", "🔺"]] }),
  q(177, 3, "sayı", "Biraz düşün", "Bir sayının iki katı 18 ise sayı kaçtır?", "□ + □ = 18", ["7", "8", "9", "10"], 2, "18'i iki eşit parçaya bölersek 9 buluruz."),
  q(178, 3, "mantık", "Biraz düşün", "Fırıncı ekmek yapar. Terzi ne diker?", "🥖 → fırıncı\n🧵 → ?", ["Giysi", "Ekmek", "Masa", "Oyuncak"], 0, "Terzi kumaştan giysi diker."),
  q(179, 3, "algı", "Biraz düşün", "Robot C2 karesinden yukarı, sonra sola ilerliyor. Nerede durur?", "", ["B1", "A1", "B2", "C1"], 0, "C2'den yukarı B2'ye, sola B1'e gider.", { routeGrid: { rows: 4, columns: 4, startRow: 2, startColumn: 1, moves: ["↑", "←"] } }),
  q(180, 3, "örüntü", "Biraz düşün", "Şekiller küçükten büyüğe sıralanıyor. Sıradaki büyüklük hangisi?", "⚪  ⚪⚪  ⚪⚪⚪  ?", ["1 daire", "2 daire", "3 daire", "4 daire"], 3, "Daire sayısı her adımda bir artıyor; sırada dört daire var."),
  q(181, 3, "sayı", "Dikkatli düşün", "Sayılar önce 3, sonra 6 artıyor. Eksik sayı hangisi?", "7 · 10 · 16 · 19 · ?", ["22", "24", "25", "26"], 2, "Artışlar +3, +6 şeklinde tekrar eder. 19'a 6 eklenir."),
  q(182, 3, "örüntü", "Dikkatli düşün", "Sıra daire, üçgen, kare; sonra ters sırayla tekrar ediyor. Sıradaki şekil hangisi?", "⚪ 🔺 🟦 🟦 🔺 ?", ["⚪", "🔺", "🟦", "⭐"], 0, "Sıra ters yönde ilerleyince kareden üçgene, sonra daireye gelir."),
  q(183, 3, "mantık", "Dikkatli düşün", "Bütün laleler çiçektir. Saksıdaki bitki lale değil. Kesin olarak ne söyleyebiliriz?", "Lale → çiçek", ["Kesin çiçektir", "Kesin ağaçtır", "Lale değildir", "Bilgi yetmez"], 3, "Lale olmayan bir bitkinin ne olduğu verilen bilgiden anlaşılamaz."),
  q(184, 3, "dikkat", "Dikkatli düşün", "Bir rafta 4 kırmızı, 2 mavi ve 3 sarı kitap var. En çok hangi renkten kitap var?", "🟥🟥🟥🟥  🟦🟦  🟨🟨🟨", ["Kırmızı", "Mavi", "Sarı", "Eşit"], 0, "Dört kırmızı kitap diğer renklerden fazladır."),
  q(185, 3, "hafıza", "Dikkatli düşün", "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", "🧩 🐸 🍒 🌂 🚀", ["Yapboz", "Kurbağa", "Kiraz", "Şemsiye"], 2, "Ortadaki simge kirazdı.", { previewPrompt: "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Ortada hangi simge vardı?" }),
  q(186, 3, "algı", "Dikkatli düşün", "Her satırda oklar çeyrek tur dönüyor. Boş yere hangi ok gelmeli?", "", ["↑ Yukarı", "→ Sağa", "↓ Aşağı", "← Sola"], 0, "Üçüncü satırda aşağı ve sola ok var; eksik olan yukarı oktur.", { matrixGrid: [["↑", "→", "↓"], ["→", "↓", "←"], ["↓", "←", "?"]] }),
  q(187, 3, "sayı", "Dikkatli düşün", "Bir oyuncak 14 lira. 20 lira veren biri kaç lira para üstü alır?", "20 − 14 = ?", ["4", "5", "6", "7"], 2, "20 liradan 14 lirayı çıkarınca 6 lira kalır."),
  q(188, 3, "mantık", "Dikkatli düşün", "Saat zamanı gösterir. Pusula neyi gösterir?", "🕒 → zaman\n🧭 → ?", ["Yön", "Hava", "Sıcaklık", "Ağırlık"], 0, "Pusula yön bulmaya yardım eder."),
  q(189, 3, "algı", "Dikkatli düşün", "Dikey aynada ↙ işareti nasıl görünür?", "↙ │ ?", ["↙", "↘", "↖", "↗"], 1, "Dikey aynada sağ ve sol yer değiştirir; ok sağa ve aşağı döner."),
  q(190, 3, "sayı", "Dikkatli düşün", "Bir üçgen 5, bir kare 2 puan. İki üçgen ve iki kare kaç puan eder?", "🔺 = 5   🟦 = 2", ["12", "13", "14", "15"], 2, "İki üçgen 10, iki kare 4 puan eder. Toplam 14'tür.")
);

questions.push(
  q(191, 4, "sayı", "Kolay", "Sayılar altışar artıyor. Eksik sayı hangisi?", "6 · 12 · 18 · ?", ["22", "24", "26", "30"], 1, "18'e 6 ekleyince 24 olur."),
  q(192, 4, "örüntü", "Kolay", "Şekiller sırayla dönüyor. Sıradaki ok hangisi?", "↑ → ↓ ?", ["↑", "→", "↓", "←"], 3, "Oklar saat yönünde çeyrek tur dönüyor; sırada sola bakan ok var."),
  q(193, 4, "dikkat", "Kolay", "Dizide kaç tane tek sayı var?", "2 · 5 · 8 · 11 · 14 · 17", ["2", "3", "4", "5"], 1, "5, 11 ve 17 tek sayılardır; toplam üç tane."),
  q(194, 4, "mantık", "Kolay", "Bir yıl 12 aydır. Yarım yıl kaç aydır?", "12 ÷ 2 = ?", ["4", "5", "6", "8"], 2, "12 ayın yarısı 6 aydır."),
  q(195, 4, "hafıza", "Kolay", "Simgeleri aklında tut. Hazır olduğunda devam et.", "🗝️ 🍋 🐢 ⭐", ["Anahtar", "Limon", "Kaplumbağa", "Yıldız"], 0, "Dizinin başında anahtar vardı.", { previewPrompt: "Simgeleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Dizinin başında hangi simge vardı?" }),
  q(196, 4, "algı", "Kolay", "Her satırda daire, kare ve üçgen birer kez bulunuyor. Eksik şekil hangisi?", "", ["⚪ Daire", "🟦 Kare", "🔺 Üçgen", "⭐ Yıldız"], 2, "Üçüncü satırda daire ve kare var; eksik olan üçgendir.", { matrixGrid: [["⚪", "🟦", "🔺"], ["🟦", "🔺", "⚪"], ["🔺", "⚪", "?"]] }),
  q(197, 4, "sayı", "Kolay", "Bir kenarı 4 birim olan karenin çevresi kaç birimdir?", "4 + 4 + 4 + 4 = ?", ["8", "12", "16", "20"], 2, "Karenin dört eşit kenarı vardır; çevresi 16 birimdir."),
  q(198, 4, "mantık", "Kolay", "Doktor hastayı muayene eder. Öğretmen kimi eğitir?", "🩺 → hasta\n📚 → ?", ["Öğrenci", "Sporcu", "Şoför", "Aşçı"], 0, "Öğretmen öğrencileri eğitir."),
  q(199, 4, "örüntü", "Kolay", "Bir büyük üçgenden sonra iki küçük üçgen geliyor. Sıradaki şekil hangisi?", "🔺 ▴ ▴ 🔺 ▴ ?", ["🔺 Büyük üçgen", "▴ Küçük üçgen", "⚪ Daire", "🟦 Kare"], 1, "Her grupta büyük üçgenden sonra iki küçük üçgen gelir."),
  q(200, 4, "dikkat", "Kolay", "Hangisi diğerlerinden farklıdır?", "Kare · Üçgen · Daire · Kilometre", ["Kare", "Üçgen", "Daire", "Kilometre"], 3, "İlk üçü şekildir; kilometre uzunluk birimidir."),
  q(201, 4, "sayı", "Biraz düşün", "Sayılar önce 4, sonra 5 artıyor. Eksik sayı hangisi?", "2 · 6 · 11 · 15 · ?", ["18", "19", "20", "21"], 2, "Artışlar +4, +5 şeklinde tekrar eder. 15'e 5 eklenir."),
  q(202, 4, "örüntü", "Biraz düşün", "Üç şeklin rengi sırayla değişiyor. Eksik şekil hangisi?", "🔴 🔵 🟡 🔵 🔴 ?", ["🔴 Kırmızı", "🔵 Mavi", "🟡 Sarı", "🟢 Yeşil"], 1, "Renk sırası kırmızı, mavi, sarı, mavi olarak tekrar eder."),
  q(203, 4, "mantık", "Biraz düşün", "Seda, Ozan'dan önce; Ozan, Eylül'den sonra geldi. Ortada kim var?", "Seda · Ozan · Eylül", ["Seda", "Ozan", "Eylül", "Bilinemez"], 1, "Ozan, Seda ve Eylül'ün arasında bulunur."),
  q(204, 4, "dikkat", "Biraz düşün", "Bir kutuda 4 siyah ve 2 gri taş var. Siyah taşlar grilerden kaç fazla?", "⚫⚫⚫⚫   ⚪⚪", ["1", "2", "3", "4"], 1, "Dört siyah taştan iki gri taşı çıkarınca fark 2 olur.", { visual: "Siyah: 4 taş     Gri: 2 taş" }),
  q(205, 4, "hafıza", "Biraz düşün", "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", "🎒 🍐 🧭 🐟 🎨", ["Çanta", "Armut", "Pusula", "Balık"], 3, "Pusuladan sonra balık geliyordu.", { previewPrompt: "Sıradaki nesneleri aklında tut. Hazır olunca devam et.", memoryQuestion: "Pusuladan sonra hangi nesne vardı?" }),
  q(206, 4, "algı", "Biraz düşün", "Robot D2'den sola ve yukarı ilerliyor. Son konumu hangisidir?", "", ["C1", "C2", "D1", "B1"], 0, "D2'den sola D1'e, yukarı C1'e gider.", { routeGrid: { rows: 5, columns: 5, startRow: 3, startColumn: 1, moves: ["←", "↑"] } }),
  q(207, 4, "sayı", "Biraz düşün", "Bir sayının üçte biri 6 ise sayı kaçtır?", "□ ÷ 3 = 6", ["12", "15", "18", "21"], 2, "6'nın üç katı 18'dir."),
  q(208, 4, "mantık", "Biraz düşün", "Bütün bisikletlerin iki tekerleği var. Parktaki araç bir bisiklet. Kaç tekerleği vardır?", "Bisiklet → 2 tekerlek", ["1", "2", "3", "4"], 1, "Bisikletlerin iki tekerleği olur."),
  q(209, 4, "algı", "Biraz düşün", "Dikey aynada ↗ işareti nasıl görünür?", "↗ │ ?", ["↗", "↘", "↖", "↙"], 2, "Sağ ve sol yer değiştirir; ok sola ve yukarı bakar."),
  q(210, 4, "örüntü", "Biraz düşün", "Sayı değil, şekil sayısı her adımda iki katına çıkıyor. Sıradaki grup kaç daire içerir?", "⚪ · ⚪⚪ · ⚪⚪⚪⚪ · ?", ["5", "6", "7", "8"], 3, "Daire sayısı 1, 2, 4 diye iki katına çıkıyor; sırada 8 var."),
  q(211, 4, "sayı", "Dikkatli düşün", "Sayılar sırayla 3 azalıyor, sonra 2 artıyor. Eksik sayı hangisi?", "20 · 17 · 19 · 16 · ?", ["17", "18", "19", "20"], 1, "İşlemler −3, +2 diye tekrar eder. 16'dan sonra 2 eklenir."),
  q(212, 4, "örüntü", "Dikkatli düşün", "Şekil her adımda çeyrek tur dönüyor. Dördüncü adımdaki yön hangisidir?", "↑ → ↓ ?", ["↑", "→", "↓", "←"], 3, "Yukarı, sağ, aşağı sırasından sonra sol gelir."),
  q(213, 4, "mantık", "Dikkatli düşün", "Bütün kareler dört kenarlıdır. Bir şekil üç kenarlı. Bu şekil kare olabilir mi?", "Kare → 4 kenar", ["Evet", "Hayır", "Bazen", "Bilgi yetmez"], 1, "Üç kenarlı bir şekil, dört kenarlı kare olamaz."),
  q(214, 4, "dikkat", "Dikkatli düşün", "Sayı dizisinde kaç tane 5 var?", "5 · 2 · 5 · 8 · 3 · 5 · 1", ["2", "3", "4", "5"], 1, "Dizide 5 sayısı üç kez geçiyor."),
  q(215, 4, "hafıza", "Dikkatli düşün", "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", "🪁 🐚 🍒 🎸 🧤", ["Uçurtma", "Deniz kabuğu", "Kiraz", "Gitar"], 2, "Tam ortadaki nesne kirazdı.", { previewPrompt: "Resimdeki sırayı aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Resimde ortada hangi nesne vardı?" }),
  q(216, 4, "algı", "Dikkatli düşün", "Her satır ve sütunda şekiller bir kez yer alıyor. Boş yere ne gelmeli?", "", ["🔵 Mavi daire", "🔺 Kırmızı üçgen", "🟨 Sarı kare", "⭐ Yıldız"], 1, "Son satırda daire ve kare var; eksik olan üçgendir.", { matrixGrid: [["🔵", "🔺", "🟨"], ["🔺", "🟨", "🔵"], ["🟨", "🔵", "?"]] }),
  q(217, 4, "sayı", "Dikkatli düşün", "Bir kitap 24 sayfa. Ece önce 7, sonra 8 sayfa okudu. Kaç sayfası kaldı?", "24 − 7 − 8 = ?", ["7", "8", "9", "10"], 2, "24'ten 7 ve 8'i çıkarınca 9 sayfa kalır."),
  q(218, 4, "mantık", "Dikkatli düşün", "A, B'den önce; C, A'dan sonra; B, C'den sonra geliyor. Sıralama hangisidir?", "A < C < B", ["A, C, B", "B, A, C", "C, B, A", "A, B, C"], 0, "Verilen ipuçları A'nın, sonra C'nin, en son B'nin geldiğini gösterir."),
  q(219, 4, "algı", "Dikkatli düşün", "Küp açınımı katlanınca ortadaki yüzün karşısında hangi yüz kalır?", "", ["A", "B", "C", "D"], 3, "Bu açınımda D yüzü, ortadaki yüzün karşısında kalır.", { cubeNet: [{ row: 1, column: 2, label: "A", color: "#f27b72" }, { row: 2, column: 1, label: "B", color: "#8bbcf3" }, { row: 2, column: 2, label: "Üst", color: "#ffe28a" }, { row: 2, column: 3, label: "C", color: "#9bd99b" }, { row: 2, column: 4, label: "D", color: "#c7a8ec" }, { row: 3, column: 2, label: "E", color: "#ffbd7d" }] }),
  q(220, 4, "sayı", "Dikkatli düşün", "Bir yıldız 3, bir daire 4 puan eder. İki yıldız ve üç daire toplam kaç puandır?", "⭐ = 3   ⚪ = 4", ["15", "16", "18", "19"], 2, "İki yıldız 6, üç daire 12 puandır. Toplam 18 eder.")
);

questions.push(
  q(221, 1, "sözel", "Biraz düşün", "Fırça boyamaya yarar. Makas ne yapmaya yarar?", "🖌️ → boyamak\n✂️ → ?", ["Ölçmek", "Kesmek", "Silmek", "Yapıştırmak"], 1, "Fırça ile boyarız; makas ile keseriz."),
  q(222, 1, "algı", "Biraz düşün", "Örnekteki değişiklik kareye de uygulanırsa hangi şekil oluşur?", "△ → ▲\n□ → ?", ["□", "■", "○", "●"], 1, "Üçgenin içi doluyor; aynı değişiklik kareye uygulanınca dolu kare olur."),
  q(223, 1, "sayı", "Dikkatli düşün", "Diziye göre sıradaki sayı hangisidir?", "2 · 5 · 7 · 10 · 12 · ?", ["14", "15", "16", "17"], 1, "Artışlar +3, +2 diye tekrar ediyor. 12'den sonra 3 eklenir."),
  q(224, 1, "mantık", "Dikkatli düşün", "Dört kartın sırası için: Yeşil, kırmızıdan önce. Mavi, kırmızının hemen önünde. Sarı, maviden sonra. Son sıradaki kart hangisidir?", "", ["Yeşil", "Mavi", "Kırmızı", "Sarı"], 3, "Mavi kırmızının hemen önünde olmalı; yeşil de kırmızıdan önce, sarı maviden sonra olduğundan sıra yeşil, mavi, kırmızı, sarı olur."),
  q(225, 1, "algı", "Dikkatli düşün", "Robot A1'den başlayıp okları izliyor. Son konumu hangisidir?", "", ["A1", "B1", "B2", "C1"], 1, "A1'den sağa A2'ye, aşağı B2'ye, aşağı C2'ye, sola C1'e ve yukarı B1'e gider.", { routeGrid: { rows: 3, columns: 3, startRow: 0, startColumn: 0, moves: ["→", "↓", "↓", "←", "↑"] } }),
  q(226, 1, "hafıza", "Dikkatli düşün", "Sıradaki simgeleri aklında tut. Hazır olduğunda devam et.", "🔺 🐟 ⭐ 🪁 🍋", ["Balık", "Uçurtma", "Limon", "Yıldız"], 2, "Yıldızdan iki sıra sonra limon geliyordu.", { previewPrompt: "Sıradaki simgeleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Yıldızdan iki sıra sonra hangi simge geliyordu?" }),
  q(227, 1, "sözel", "Biraz düşün", "Kod anahtarına göre 3-1-2 dizisi hangi şekilleri gösterir?", "1 = ○   2 = △   3 = □", ["□ ○ △", "△ □ ○", "○ △ □", "□ △ ○"], 0, "3 kareyi, 1 daireyi, 2 üçgeni gösterir. Sıra kare, daire, üçgendir."),
  q(228, 1, "dikkat", "Dikkatli düşün", "Dizide kaç tane mavi daire var?", "🔵 🔺 🟦 ⚪ 🔵 🟨 🟢 🔵", ["2", "3", "4", "5"], 1, "Mavi daireler birinci, beşinci ve sekizinci şekillerdir; mavi kare daire sayılmaz."),
  q(229, 2, "sözel", "Dikkatli düşün", "Bir saat 60 dakikadan oluşur. Bir hafta hangi zaman birimlerinden oluşur?", "1 saat → 60 dakika\n1 hafta → ?", ["Gün", "Ay", "Mevsim", "Yıl"], 0, "Saat dakika birimlerinden oluştuğu gibi hafta da günlerden oluşur."),
  q(230, 2, "sözel", "Dikkatli düşün", "Mert, yağmur başlamadan önce pencereyi kapattı ve balkondaki minderleri içeri aldı. Sence bunu neden yaptı?", "", ["Eşyaların ıslanmasını önlemek için", "Odayı daha aydınlık yapmak için", "Bitkileri sulamak için", "Dışarıyı daha iyi görmek için"], 0, "Yağmur başlamadan pencereyi kapatıp minderleri içeri almak, eşyaların ıslanmasını önler.", { visual: "Mert, yağmur başlamadan önce pencereyi kapattı ve balkondaki minderleri içeri aldı." }),
  q(231, 2, "sayı", "Dikkatli düşün", "Sıradaki sayı hangisidir?", "3 · 6 · 12 · 15 · 30 · ?", ["32", "33", "34", "36"], 1, "İşlemler +3, ×2 diye tekrar ediyor. 30'dan sonra 3 eklenir."),
  q(232, 2, "sayı", "Biraz düşün", "Tablodaki bilgilere göre toplam kaç kitap okunmuştur?", "Pazartesi: 4 kitap\nSalı: 7 kitap\nÇarşamba: 3 kitap", ["11", "12", "13", "14"], 3, "Üç gündeki kitap sayıları 4 + 7 + 3 = 14 eder.", { visual: "Pazartesi: 4 kitap\nSalı: 7 kitap\nÇarşamba: 3 kitap" }),
  q(233, 2, "mantık", "Dikkatli düşün", "Dört çocuk sıraya giriyor. Cem, Ali'den önce; Banu, Ali'den hemen sonra; Duru, Banu'dan sonra. Üçüncü sırada kim vardır?", "", ["Cem", "Ali", "Banu", "Duru"], 2, "Koşullar sırayı Cem, Ali, Banu, Duru olarak belirler. Üçüncü Banu'dur."),
  q(234, 2, "algı", "Dikkatli düşün", "Ok her adımda saat yönünde çeyrek tur dönüyor. Eksik ok hangisidir?", "↑ · → · ↓ · ← · ?", ["↑", "→", "↓", "←"], 0, "Dört yön tamamlandıktan sonra sıra yeniden yukarı oku ile başlar."),
  q(235, 2, "hafıza", "Dikkatli düşün", "Nesneleri aklında tut. Hazır olduğunda devam et.", "🍐 🧭 🍀 🐟 🎨 🗝️", ["Pusula", "Balık", "Yonca", "Anahtar"], 1, "Pusuladan sonra iki nesne geçince balık geliyordu.", { previewPrompt: "Nesneleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Pusuladan sonra iki nesne geçince hangi nesne geliyordu?" }),
  q(236, 2, "dikkat", "Dikkatli düşün", "Listede hem tek hem de 5'ten büyük kaç sayı vardır?", "3 · 7 · 4 · 9 · 12 · 11 · 5", ["2", "3", "4", "5"], 1, "Koşulları sağlayan sayılar 7, 9 ve 11'dir; toplam üç sayı vardır."),
  q(237, 3, "sözel", "Dikkatli düşün", "Metne göre öğrenciler bahçeyi sulamak için ne kullanıyor?", "Okulun bahçesindeki öğrenciler yağmur suyunu bir depoda biriktiriyordu. Kurak günlerde bu suyu bitkileri sulamak için kullanıyorlardı.", ["Depoda biriktirdikleri yağmur suyunu", "İçme suyu şişelerini", "Yakındaki gölün suyunu", "Yalnızca yağmur yağarken biriken suyu"], 0, "Metinde, depoda biriktirilen yağmur suyunun bahçeyi sulamak için kullanıldığı söyleniyor."),
  q(238, 3, "sözel", "Biraz düşün", "Tohum-fidan ilişkisine en çok benzeyen ilişki hangisidir?", "Tohum → fidan", ["Yumurta → civciv", "Dal → yaprak", "Ağaç → orman", "Toprak → taş"], 0, "Tohum büyüyerek fidana dönüşür; yumurtadan da civciv çıkar."),
  q(239, 3, "sayı", "Dikkatli düşün", "Sayılar sırayla 3 artıyor, sonra 1 azalıyor. Dizi nasıl devam eder?", "8 · 11 · 10 · 13 · 12 · ?", ["13", "14", "15", "16"], 2, "Artışlar +3, −1 diye tekrar eder. 12'ye 3 ekleyince 15 olur."),
  q(240, 3, "sayı", "Dikkatli düşün", "Grafikteki bilgilere göre Elif ve Mert'in okuduğu kitapların toplamı, Can'ınkinden kaç fazladır?", "Elif: 12 kitap\nMert: 9 kitap\nCan: 15 kitap", ["3", "6", "9", "12"], 1, "Elif ve Mert toplam 21 kitap okudu. 21 − 15 = 6."),
  q(241, 3, "algı", "Biraz düşün", "Her satırda ilk iki sayının toplamı üçüncü sayıyı verir. Eksik sayı hangisidir?", "", ["13", "14", "15", "16"], 2, "Son satırda 6 + 9 = 15 olur.", { matrixGrid: [["3", "5", "8"], ["4", "7", "11"], ["6", "9", "?"]] }),
  q(242, 3, "mantık", "Dikkatli düşün", "Dört yarışmacının sırası için: Ece, Bora'dan önce; Deniz, Ece'den sonra ama Bora'dan önce; Arda, Bora'dan sonra bitirdi. İkinci kim oldu?", "", ["Ece", "Deniz", "Bora", "Arda"], 1, "Koşullar sıralamayı Ece, Deniz, Bora, Arda olarak belirler; ikinci Deniz'dir."),
  q(243, 3, "algı", "Büyük meydan okuma", "Küp açınımı katlanınca A yüzünün karşısında hangi yüz kalır?", "", ["B", "C", "D", "E"], 1, "A, B, C ve D yüzleri şeridi oluşturur; şerit katlanınca A ile C karşı karşıya gelir.", { cubeNet: [{ row: 1, column: 2, label: "E", color: "#ffe28a" }, { row: 2, column: 1, label: "A", color: "#f27b72" }, { row: 2, column: 2, label: "B", color: "#8bbcf3" }, { row: 2, column: 3, label: "C", color: "#9bd99b" }, { row: 2, column: 4, label: "D", color: "#c7a8ec" }, { row: 3, column: 2, label: "F", color: "#ffbd7d" }] }),
  q(244, 3, "hafıza", "Kaşif seviyesi", "Simgeleri aklında tut. Hazır olduğunda devam et.", "🔔 🐢 🧩 🍇 🚲 🪁 🌙", ["Kaplumbağa", "Üzüm", "Bisiklet", "Uçurtma"], 2, "Yapbozdan sonra iki sıra geçince bisiklet geliyordu.", { previewPrompt: "Simgeleri aklında tut. Hazır olduğunda devam et.", memoryQuestion: "Yapbozdan sonra iki sıra geçince hangi simge geliyordu?" }),
  q(245, 4, "sözel", "Dikkatli düşün", "Metinden hangi sonuca ulaşılabilir?", "Bir okulun bahçesinde öğrenciler yağmur suyunu depoluyordu. Sıcak ve yağışsız günlerde depodaki suyu kullanıyor, depoda su azaldığında bitkilerin çevresini yapraklarla örtüyorlardı.", ["Öğrenciler suyu dikkatli kullanmaya çalışıyor.", "Bahçedeki bitkiler yağmurda hiç ıslanmaz.", "Yapraklar depodaki suyu artırır.", "Öğrenciler bitkileri yalnızca kışın suluyor."], 0, "Su azaldığında başka bir yöntem kullanmaları, suyu dikkatli kullanmaya çalıştıklarını gösterir."),
  q(246, 4, "sayı", "Kaşif seviyesi", "Tablodaki sayı ilişkisine göre soru işareti yerine hangisi gelmelidir?", "", ["72", "85", "91", "97"], 1, "Her satırdaki ilk iki sayının karelerini toplarsak üçüncü sayı çıkar. Son satırda 6² + 7² = 85 olur.", { matrixGrid: [["2", "3", "13"], ["4", "5", "41"], ["6", "7", "?"]] }),
  q(247, 4, "sözel", "Biraz düşün", "Kod anahtarına göre 2-4-1-3 hangi harf dizisini verir?", "1 = M   2 = A   3 = S   4 = K", ["A K M S", "K A S M", "A M K S", "S K A M"], 0, "2=A, 4=K, 1=M ve 3=S olduğundan kod A-K-M-S olur."),
  q(248, 4, "algı", "Büyük meydan okuma", "Küp açınımı katlanınca B yüzünün karşısında hangi yüz kalır?", "", ["A", "C", "E", "F"], 2, "B yüzünün karşısında, şeridin ucundaki E yüzü kalır.", { cubeNet: [{ row: 1, column: 2, label: "A", color: "#f27b72" }, { row: 2, column: 1, label: "C", color: "#8bbcf3" }, { row: 2, column: 2, label: "B", color: "#ffe28a" }, { row: 2, column: 3, label: "D", color: "#9bd99b" }, { row: 2, column: 4, label: "E", color: "#c7a8ec" }, { row: 3, column: 2, label: "F", color: "#ffbd7d" }] }),
  q(249, 4, "mantık", "Dikkatli düşün", "Dört sunumun sırası için: Resim, bilimden hemen sonra; müzik, resimden hemen sonra; şiir, müzikten sonra. Üçüncü sunum hangisidir?", "", ["Bilim", "Resim", "Müzik", "Şiir"], 2, "Koşullar sırayı bilim, resim, müzik, şiir olarak belirler; üçüncü müziktir."),
  q(250, 4, "sayı", "Dikkatli düşün", "Diziye göre sıradaki sayı hangisidir?", "4 · 9 · 27 · 32 · 96 · 101 · ?", ["106", "202", "303", "306"], 2, "İşlemler +5, ×3 diye tekrar eder. 101 × 3 = 303."),
  q(251, 4, "sayı", "Dikkatli düşün", "Tablodaki bilgilere göre salı ve çarşamba günleri toplam kaç ziyaretçi gelmiştir?", "Pazartesi: 36\nSalı: 48\nÇarşamba: 57\nPerşembe: 42", ["95", "99", "105", "114"], 2, "48 + 57 = 105 ziyaretçi."),
  q(252, 4, "algı", "Büyük meydan okuma", "Robot E2'den başlayıp yolu izliyor. Son konumu hangisidir?", "", ["B4", "C3", "D3", "E3"], 2, "E2'den yukarı D2'ye, sağa D3'e, aşağı E3'e, sağa E4'e, yukarı D4'e ve sola D3'e ulaşır.", { routeGrid: { rows: 5, columns: 5, startRow: 4, startColumn: 1, moves: ["↑", "→", "↓", "→", "↑", "←"] } })
);

questions.push(
  q(253, 2, "sayı", "Kaşif seviyesi", "Dört kutuda başlangıçta eşit sayıda taş var. Toplamlarına 3 taş eklenince 27 taş oluyor. Başlangıçta her kutuda kaç taş vardı?", "", ["5", "6", "7", "8"], 1, "Önce eklenen 3 taşı çıkarırız: 27 − 3 = 24. 24 taşı dört eşit kutuya bölersek her birinde 6 taş vardır."),
  q(254, 3, "örüntü", "Kaşif seviyesi", "İki sayı dizisi sırayla iç içe ilerliyor. Sıradaki sayı hangisidir?", "2 · 10 · 4 · 13 · 6 · 16 · ?", ["7", "8", "18", "19"], 1, "Tek sıralardaki sayılar 2, 4, 6 diye; çift sıralardakiler 10, 13, 16 diye ilerliyor. Sıradaki tek sıralı sayı 8 olur."),
  q(255, 4, "mantık", "Kaşif seviyesi", "A, B ve C kutularındaki taşların ağırlıkları için A+B = 12, B+C = 14 ve A+C = 10. En ağır kutu hangisidir?", "A + B = 12\nB + C = 14\nA + C = 10", ["A", "B", "C", "Hepsi eşit"], 1, "A+B, A+C'den büyük olduğundan B, C'den ağırdır. B+C, A+C'den büyük olduğundan B, A'dan da ağırdır.")
);

const screens = {
  home: document.querySelector("#home-screen"),
  quiz: document.querySelector("#quiz-screen"),
  result: document.querySelector("#result-screen")
};
const elements = {
  brand: document.querySelector(".brand"),
  sources: document.querySelector(".sources"),
  avatar: document.querySelector("#avatar-button"),
  startExam: document.querySelector("#start-exam"),
  exit: document.querySelector("#exit-quiz"),
  count: document.querySelector("#question-count"),
  stage: document.querySelector("#question-stage"),
  progress: document.querySelector("#progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  stars: document.querySelector("#quiz-stars"),
  category: document.querySelector("#question-category"),
  difficulty: document.querySelector("#question-difficulty"),
  prompt: document.querySelector("#question-prompt"),
  visual: document.querySelector("#question-visual"),
  answers: document.querySelector("#answer-grid"),
  feedback: document.querySelector("#feedback"),
  skip: document.querySelector("#skip-question"),
  next: document.querySelector("#next-question"),
  resultTitle: document.querySelector("#result-title"),
  resultEyebrow: document.querySelector("#result-eyebrow"),
  resultMessage: document.querySelector("#result-message"),
  resultStars: document.querySelector("#result-stars"),
  resultScoreLabel: document.querySelector("#result-score-label"),
  correctCount: document.querySelector("#correct-count"),
  skippedCount: document.querySelector("#skipped-count"),
  totalCount: document.querySelector("#total-count"),
  reviewSection: document.querySelector("#review-section"),
  review: document.querySelector("#review-list"),
  home: document.querySelector("#home-button"),
  retry: document.querySelector("#retry-button"),
  bestScore: document.querySelector("#best-score"),
  bestScoreLabel: document.querySelector("#best-score-label"),
  modal: document.querySelector("#difficulty-modal"),
  modalHeading: document.querySelector("#modal-heading"),
  modalCategory: document.querySelector("#modal-category-name"),
  closeModal: document.querySelector("#close-practice-modal"),
  examModal: document.querySelector("#exam-modal"),
  closeExamModal: document.querySelector("#close-exam-modal"),
  examModalHeading: document.querySelector("#exam-modal-heading"),
  examModalSubtitle: document.querySelector("#exam-modal-subtitle"),
  examGradeOptions: document.querySelector("#exam-grade-options"),
  examFormOptions: document.querySelector("#exam-form-options"),
  backExamGrades: document.querySelector("#back-exam-grades")
};

const practiceGroups = {
  general: { label: "Genel", categories: null },
  logic: { label: "Mantık", categories: ["mantık", "sözel"] },
  memory: { label: "Hafıza", categories: ["hafıza", "dikkat"] },
  visual: { label: "Görsel", categories: ["algı", "örüntü"] },
  attention: { label: "Dikkat", categories: ["dikkat"] },
  math: { label: "Matematik", categories: ["sayı"] }
};
const levels = {
  easy: { label: "Kolay", difficulties: ["Kolay"] },
  medium: { label: "Orta", difficulties: ["Biraz düşün", "Dikkatli düşün", "Zihin açılıyor"] },
  hard: { label: "Zor", difficulties: ["Kaşif seviyesi", "Büyük meydan okuma"] }
};
const rowLabels = ["A", "B", "C", "D", "E"];
const EXAM_QUESTION_LIMIT = 20;
const EXAM_FORM_COUNT = 10;
const examForms = {};

let activeQuestions = [...questions];
let currentIndex = 0;
let responses = [];
let sessionMode = "exam";
let selectedExamGrade = 2;
let selectedExamForm = 1;
let selectedPracticeGroup = null;
let selectedPracticeLevel = null;
let memoryPreview = false;
let lastPracticeTrigger = null;

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => {
    screen.hidden = name !== screenName;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getBestScore(grade, form = selectedExamForm, total = examForms[grade]?.[form]?.length || 0) {
  const key = `merakli-zihin-best-grade-${grade}-exam-${form}`;
  const savedTotal = localStorage.getItem(`${key}-total`);
  const savedScore = Number(localStorage.getItem(key));
  if (savedTotal !== String(total) || !Number.isFinite(savedScore)) return 0;
  return Math.min(total, Math.max(0, savedScore));
}

function shuffleQuestions(questionSet) {
  const shuffled = [...questionSet];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function buildExamForms() {
  [1, 2, 3, 4].forEach((grade) => {
    const pool = shuffleQuestions(questions.filter((question) => question.grade === grade));
    const formSize = Math.min(EXAM_QUESTION_LIMIT, pool.length);
    if (formSize === 0) return;
    examForms[grade] = {};
    for (let form = 1; form <= EXAM_FORM_COUNT; form += 1) {
      const start = Math.floor(((form - 1) * pool.length) / EXAM_FORM_COUNT);
      const formQuestions = Array.from(
        { length: formSize },
        (_, offset) => pool[(start + offset) % pool.length]
      );
      examForms[grade][form] = shuffleQuestions(formQuestions);
    }
  });
}

function getPracticeQuestions(groupKey, levelKey) {
  const group = practiceGroups[groupKey];
  const level = levels[levelKey];
  if (!group || !level) return [];
  return questions.filter((question) => {
    const matchesGroup = !group.categories || group.categories.includes(question.category);
    return matchesGroup && level.difficulties.includes(question.difficulty);
  });
}

function beginSession(questionSet, mode) {
  activeQuestions = [...questionSet];
  if (activeQuestions.length === 0) return;
  sessionMode = mode;
  currentIndex = 0;
  responses = Array(activeQuestions.length).fill(null);
  memoryPreview = Boolean(activeQuestions[0].previewPrompt);
  showScreen("quiz");
  renderQuestion();
}

function startExam(grade = selectedExamGrade, form = selectedExamForm) {
  const examQuestions = examForms[grade]?.[form];
  if (!examQuestions || examQuestions.length === 0) return;
  selectedExamGrade = grade;
  selectedExamForm = form;
  selectedPracticeGroup = null;
  selectedPracticeLevel = null;
  closeExamModal(false);
  beginSession(shuffleQuestions(examQuestions), "exam");
}

function openExamModal() {
  showExamGradeOptions();
  document.querySelectorAll("[data-exam-grade]").forEach((button) => {
    const grade = Number(button.dataset.examGrade);
    const poolCount = questions.filter((question) => question.grade === grade).length;
    const formCount = examForms[grade]?.[1]?.length || 0;
    button.disabled = formCount === 0;
    button.querySelector("[data-grade-count]").textContent = `${poolCount} soruluk havuz · ${EXAM_FORM_COUNT} form`;
  });
  elements.examModal.hidden = false;
  document.body.classList.add("modal-open");
  elements.examModal.querySelector("[data-exam-grade]:not(:disabled)")?.focus();
}

function showExamGradeOptions() {
  elements.examModalHeading.textContent = "Sınıfını seç";
  elements.examModalSubtitle.textContent = `Her sınıfın soru havuzu ayrıdır. Sonraki adımda ${EXAM_FORM_COUNT} formdan birini seç.`;
  elements.examGradeOptions.hidden = false;
  elements.examFormOptions.hidden = true;
  elements.backExamGrades.hidden = true;
  elements.examGradeOptions.querySelector("[data-exam-grade]:not(:disabled)")?.focus();
}

function showExamFormOptions(grade) {
  selectedExamGrade = grade;
  elements.examModalHeading.textContent = `${grade}. sınıf denemeleri`;
  const poolCount = questions.filter((question) => question.grade === grade).length;
  const formCount = examForms[grade]?.[1]?.length || 0;
  elements.examModalSubtitle.textContent = poolCount < formCount * EXAM_FORM_COUNT
    ? `Her form ${formCount} soru içerir. Havuzda ${poolCount} soru olduğundan formlar arasında sorular tekrar edebilir.`
    : `Her form havuzdan karışık seçilen ${formCount} sorudan oluşur.`;
  elements.examGradeOptions.hidden = true;
  elements.examFormOptions.hidden = false;
  elements.backExamGrades.hidden = false;

  elements.examFormOptions.replaceChildren();
  for (let form = 1; form <= EXAM_FORM_COUNT; form += 1) {
    const count = examForms[grade]?.[form]?.length || 0;
    const score = getBestScore(grade, form, count);
    const button = document.createElement("button");
    button.className = "exam-grade-option";
    button.type = "button";
    button.dataset.examForm = String(form);
    button.disabled = count === 0;
    button.setAttribute("aria-label", `Exam ${form}, ${count} soru, rekor ${score}/${count}`);
    const title = document.createElement("strong");
    title.textContent = `Exam ${form}`;
    const details = document.createElement("small");
    details.textContent = `${count} soru · rekor ${score}/${count}`;
    button.append(title, details);
    button.addEventListener("click", () => startExam(grade, form));
    elements.examFormOptions.append(button);
  }
  elements.examFormOptions.querySelector("[data-exam-form]:not(:disabled)")?.focus();
}

function closeExamModal(restoreFocus = true) {
  elements.examModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (restoreFocus) elements.startExam.focus();
}

function startPractice(groupKey, levelKey) {
  const questionSet = getPracticeQuestions(groupKey, levelKey);
  if (questionSet.length === 0) return;
  selectedPracticeGroup = groupKey;
  selectedPracticeLevel = levelKey;
  closePracticeModal(false);
  beginSession(questionSet, "practice");
}

function openPracticeModal(groupKey, trigger) {
  const group = practiceGroups[groupKey];
  if (!group) return;
  selectedPracticeGroup = groupKey;
  lastPracticeTrigger = trigger;
  elements.modalHeading.textContent = `${group.label} pratiği`;
  elements.modalCategory.textContent = "Çalışmak istediğin seviyeyi seç.";

  document.querySelectorAll("[data-level]").forEach((button) => {
    const levelKey = button.dataset.level;
    const count = getPracticeQuestions(groupKey, levelKey).length;
    button.disabled = count === 0;
    button.querySelector("small").textContent = `${count} soru`;
  });

  elements.modal.hidden = false;
  document.body.classList.add("modal-open");
  elements.modal.querySelector("[data-level]:not(:disabled)")?.focus();
}

function closePracticeModal(restoreFocus = true) {
  elements.modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (restoreFocus) lastPracticeTrigger?.focus();
}

function renderQuestion() {
  const question = activeQuestions[currentIndex];
  const position = currentIndex + 1;
  const answeredCount = responses.filter((response) => response !== null).length;
  elements.count.textContent = `Soru ${position} / ${activeQuestions.length}`;
  elements.stage.textContent = sessionMode === "exam"
    ? `${selectedExamGrade}. sınıf · Exam ${selectedExamForm}`
    : `${practiceGroups[selectedPracticeGroup].label} · ${levels[selectedPracticeLevel].label}`;
  elements.progress.setAttribute("aria-label", sessionMode === "exam" ? "Deneme ilerlemesi" : "Pratik ilerlemesi");
  elements.progress.setAttribute("aria-valuenow", String(Math.round((answeredCount / activeQuestions.length) * 100)));
  elements.progressFill.style.width = `${(answeredCount / activeQuestions.length) * 100}%`;
  elements.stars.textContent = `⭐ ${responses.filter((response) => response?.correct).length}`;
  elements.category.textContent = question.categoryLabel.toLocaleUpperCase("tr-TR");
  elements.difficulty.textContent = question.difficulty;
  elements.prompt.textContent = memoryPreview ? question.previewPrompt : question.memoryQuestion || question.prompt;
  renderVisual(question, memoryPreview);
  elements.feedback.hidden = true;
  elements.feedback.classList.remove("incorrect");
  elements.answers.hidden = memoryPreview;
  elements.next.hidden = !memoryPreview;
  elements.next.textContent = "Resmi gördüm →";
  elements.skip.hidden = memoryPreview;
  elements.answers.replaceChildren();

  if (memoryPreview) return;

  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.setAttribute("aria-label", `${String.fromCharCode(65 + index)}: ${choice}`);
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const text = document.createElement("span");
    text.textContent = choice;
    button.append(letter, text);
    button.addEventListener("click", () => selectAnswer(index));
    elements.answers.append(button);
  });
}

function renderVisual(question, isMemoryPreview) {
  elements.visual.replaceChildren();
  elements.visual.className = "question-visual";
  if (question.previewPrompt && !isMemoryPreview) {
    elements.visual.hidden = true;
    return;
  }
  elements.visual.hidden = false;

  if (question.cubeNet) {
    elements.visual.classList.add("visual-structured", "cube-visual");
    const net = document.createElement("div");
    net.className = "cube-net";
    net.style.gridTemplateColumns = "repeat(4, minmax(50px, 72px))";
    question.cubeNet.forEach((face) => {
      const cell = document.createElement("span");
      cell.className = "cube-face";
      cell.textContent = face.label;
      cell.style.gridRow = String(face.row);
      cell.style.gridColumn = String(face.column);
      cell.style.backgroundColor = face.color;
      net.append(cell);
    });
    elements.visual.append(net);
  } else if (question.routeGrid) {
    elements.visual.classList.add("visual-structured", "route-visual");
    const { rows, columns, startRow, startColumn, moves } = question.routeGrid;
    const path = new Set([`${startRow},${startColumn}`]);
    let row = startRow;
    let column = startColumn;
    moves.forEach((move) => {
      if (move === "↑") row -= 1;
      if (move === "↓") row += 1;
      if (move === "←") column -= 1;
      if (move === "→") column += 1;
      path.add(`${row},${column}`);
    });
    const board = document.createElement("div");
    board.className = "route-board";
    board.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
    board.setAttribute("aria-label", "Robotun ilerleyebileceği kareli yol");
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < columns; c += 1) {
        const cell = document.createElement("span");
        cell.className = "route-cell";
        const coordinate = document.createElement("small");
        coordinate.textContent = `${rowLabels[r]}${c + 1}`;
        const marker = document.createElement("span");
        marker.textContent = r === startRow && c === startColumn
          ? "🤖"
          : path.has(`${r},${c}`) ? "·" : "";
        cell.append(coordinate, marker);
        board.append(cell);
      }
    }
    const moveList = document.createElement("p");
    moveList.className = "route-moves";
    moveList.textContent = `Robotun yolu: ${moves.join("  ")}`;
    elements.visual.append(board, moveList);
  } else if (question.stackGrid) {
    elements.visual.classList.add("visual-structured", "stack-visual");
    const grid = document.createElement("div");
    grid.className = "stack-grid";
    grid.style.gridTemplateColumns = `repeat(${question.stackGrid[0].length}, 58px)`;
    question.stackGrid.flat().forEach((stack) => {
      const cell = document.createElement("span");
      cell.className = "stack-cell";
      if (stack) {
        for (let level = 0; level < stack.height; level += 1) {
          const block = document.createElement("span");
          block.className = "stack-block";
          block.style.backgroundColor = stack.color;
          cell.append(block);
        }
      } else {
        cell.classList.add("stack-cell-empty");
      }
      grid.append(cell);
    });
    elements.visual.append(grid);
  } else if (question.matrixGrid) {
    elements.visual.classList.add("visual-structured", "matrix-visual");
    const grid = document.createElement("div");
    grid.className = "matrix-grid";
    grid.style.gridTemplateColumns = `repeat(${question.matrixGrid[0].length}, minmax(54px, 76px))`;
    question.matrixGrid.flat().forEach((symbol) => {
      const cell = document.createElement("span");
      cell.className = "matrix-cell";
      cell.textContent = symbol;
      grid.append(cell);
    });
    elements.visual.append(grid);
  } else if (question.visual) {
    elements.visual.classList.add("question-visual-text");
    elements.visual.textContent = question.visual;
  } else {
    elements.visual.hidden = true;
  }
}

function selectAnswer(selectedIndex) {
  const question = activeQuestions[currentIndex];
  const correct = selectedIndex === question.answer;
  responses[currentIndex] = { selectedIndex, correct };

  [...elements.answers.children].forEach((button, index) => {
    button.disabled = false;
    button.classList.remove("selected-neutral", "selected-correct", "selected-wrong", "correct-reveal");
    if (index === selectedIndex) {
      button.classList.add(sessionMode === "exam" ? "selected-neutral" : correct ? "selected-correct" : "selected-wrong");
    }
    if (sessionMode === "practice" && !correct && index === question.answer) {
      button.classList.add("correct-reveal");
    }
  });

  elements.feedback.textContent = sessionMode === "exam"
    ? "Cevabın kaydedildi. Sınav sonunda cevaplarını birlikte inceleyebilirsin."
    : `${correct ? "Harika! Doğru cevap. 🌟" : "Güzel deneme! Birlikte öğrenelim. 💪"} ${question.explanation}`;
  elements.feedback.classList.toggle("incorrect", sessionMode === "practice" && !correct);
  elements.feedback.hidden = false;
  elements.skip.hidden = true;
  const completed = responses.filter((response) => response !== null).length;
  elements.progress.setAttribute("aria-valuenow", String(Math.round((completed / activeQuestions.length) * 100)));
  elements.progressFill.style.width = `${(completed / activeQuestions.length) * 100}%`;
  elements.next.textContent = currentIndex === activeQuestions.length - 1 ? "Sonucu gör ✨" : "Devam et →";
  elements.next.hidden = false;
  elements.stars.textContent = `⭐ ${responses.filter((response) => response?.correct).length}`;
}

function goNext() {
  if (memoryPreview) {
    memoryPreview = false;
    renderQuestion();
    return;
  }
  if (currentIndex === activeQuestions.length - 1) {
    showResults();
    return;
  }
  currentIndex += 1;
  memoryPreview = Boolean(activeQuestions[currentIndex].previewPrompt);
  renderQuestion();
}

function skipQuestion() {
  responses[currentIndex] = { selectedIndex: null, correct: false, skipped: true };
  goNext();
}

function showResults() {
  const correct = responses.filter((response) => response?.correct).length;
  const skipped = responses.filter((response) => response?.skipped).length;
  if (sessionMode === "exam") {
    const total = activeQuestions.length;
    const key = `merakli-zihin-best-grade-${selectedExamGrade}-exam-${selectedExamForm}`;
    const previousBest = getBestScore(selectedExamGrade, selectedExamForm, total);
    const best = Math.max(previousBest, correct);
    localStorage.setItem(key, String(best));
    localStorage.setItem(`${key}-total`, String(total));
    elements.bestScore.textContent = `${best}/${total}`;
    elements.bestScoreLabel.textContent = `${selectedExamGrade}. sınıf · Exam ${selectedExamForm}`;
  }
  elements.resultEyebrow.textContent = sessionMode === "exam"
    ? `${selectedExamGrade}. SINIF · EXAM ${selectedExamForm} TAMAMLANDI`
    : "ORTAK PRATİK TAMAMLANDI";
  elements.resultStars.textContent = String(correct);
  elements.resultScoreLabel.textContent = sessionMode === "exam"
    ? "⭐ doğru cevap"
    : `⭐ doğru cevap · ${activeQuestions.length} soruda`;
  elements.correctCount.textContent = String(correct);
  elements.skippedCount.textContent = String(skipped);
  elements.totalCount.textContent = String(activeQuestions.length);
  elements.resultTitle.textContent = sessionMode === "practice"
    ? "Pratik tamamlandı!"
    : correct === activeQuestions.length
      ? "Muhteşem, hepsini bildin!"
      : correct >= Math.ceil(activeQuestions.length * 0.7)
        ? "Harika iş çıkardın!"
        : "Çok güzel denedin!";
  const reviewQuestions = activeQuestions
    .map((question, index) => ({ question, response: responses[index], index }))
    .filter(({ response }) => !response?.correct);
  elements.resultMessage.textContent = reviewQuestions.length === 0
    ? "Hepsini doğru yanıtladın! Harika iş çıkardın. 🌟"
    : sessionMode === "exam"
      ? "Bu özgün alıştırma resmî MEB sınavı değildir. Yanlış sorularına birlikte bakalım."
      : "Her alıştırma yeni bir keşif. Yanlış sorularına birlikte bakalım.";
  elements.review.replaceChildren();
  elements.reviewSection.hidden = reviewQuestions.length === 0;

  reviewQuestions.forEach(({ question, response, index }) => {
    const item = document.createElement("article");
    item.className = "review-item";
    const title = document.createElement("strong");
    title.textContent = `${index + 1}. soru · `;
    const prompt = document.createElement("p");
    prompt.className = "review-question";
    prompt.textContent = question.memoryQuestion || question.prompt;
    const selectedAnswer = document.createElement("span");
    selectedAnswer.className = "review-answer";
    selectedAnswer.textContent = response?.skipped
      ? "Bu soruyu boş bıraktın."
      : `Senin cevabın: ${question.choices[response.selectedIndex]}`;
    const correctAnswer = document.createElement("span");
    correctAnswer.className = "review-correct";
    correctAnswer.textContent = `Doğru cevap: ${question.choices[question.answer]}`;
    const explanation = document.createElement("p");
    explanation.className = "review-explanation";
    explanation.textContent = question.explanation;
    item.append(title, prompt, selectedAnswer, correctAnswer, explanation);
    elements.review.append(item);
  });
  showScreen("result");
}

function goHome() {
  closePracticeModal(false);
  closeExamModal(false);
  showScreen("home");
}

elements.startExam.addEventListener("click", openExamModal);
elements.brand.addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
});
document.addEventListener("click", (event) => {
  if (elements.sources.open && !elements.sources.contains(event.target)) {
    elements.sources.open = false;
  }
});
elements.avatar.addEventListener("click", goHome);
elements.exit.addEventListener("click", goHome);
elements.skip.addEventListener("click", skipQuestion);
elements.next.addEventListener("click", goNext);
elements.home.addEventListener("click", goHome);
elements.retry.addEventListener("click", () => {
  if (sessionMode === "exam") startExam(selectedExamGrade, selectedExamForm);
  else startPractice(selectedPracticeGroup, selectedPracticeLevel);
});
document.querySelectorAll("[data-practice]").forEach((button) => {
  button.addEventListener("click", () => openPracticeModal(button.dataset.practice, button));
});
document.querySelectorAll("[data-level]").forEach((button) => {
  button.addEventListener("click", () => startPractice(selectedPracticeGroup, button.dataset.level));
});
elements.closeModal.addEventListener("click", () => closePracticeModal());
elements.closeExamModal.addEventListener("click", () => closeExamModal());
elements.modal.addEventListener("click", (event) => {
  if (event.target === elements.modal) closePracticeModal();
});
elements.examModal.addEventListener("click", (event) => {
  if (event.target === elements.examModal) closeExamModal();
});
document.querySelectorAll("[data-exam-grade]").forEach((button) => {
  button.addEventListener("click", () => showExamFormOptions(Number(button.dataset.examGrade)));
});
elements.backExamGrades.addEventListener("click", showExamGradeOptions);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.modal.hidden) closePracticeModal();
  if (event.key === "Escape" && !elements.examModal.hidden) closeExamModal();
});
buildExamForms();
elements.bestScore.textContent = `${getBestScore(selectedExamGrade)}/${examForms[selectedExamGrade]?.[1]?.length || 0}`;
elements.bestScoreLabel.textContent = `${selectedExamGrade}. sınıf · Exam ${selectedExamForm}`;
