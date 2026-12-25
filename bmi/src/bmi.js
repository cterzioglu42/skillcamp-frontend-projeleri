export const calculate = (heightCm, weightKg) => weightKg / (heightCm / 100) ** 2;

export const categories = [
  { max: 18.5, name: "Zayıf", diet: ["Kahvaltıda yumurta, peynir ve tam tahıllı ekmek", "Ara öğünde kuruyemiş ve süt", "Öğle ve akşam protein + pilav/makarna", "Günde 5-6 öğün"] },
  { max: 25, name: "Normal", diet: ["Dengeli tabak: sebze, protein, tam tahıl", "Günde 2-3 porsiyon meyve", "Haftada 2 gün balık", "Günde en az 2 litre su"] },
  { max: 30, name: "Fazla kilolu", diet: ["Şekerli içecekleri bırakın", "Her öğünde bol sebze ve salata", "Beyaz ekmek yerine tam buğday", "Haftada en az 150 dakika yürüyüş"] },
  { max: Infinity, name: "Obez", diet: ["Bir diyetisyen ve doktora danışın", "Porsiyonları küçültün", "Kızartma ve paketli gıdalardan uzak durun", "Her gün hafif tempolu hareket"] },
];

export const categoryOf = (value) => categories.find((c) => value < c.max);
