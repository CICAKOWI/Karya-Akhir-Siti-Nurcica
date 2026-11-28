// Data untuk 32 Aksara Sunda Ngalagena
export const aksaraSundaData = [
  { aksara: 'ᮃ', latin: 'A', category: 'Ngalagena' },
  { aksara: 'ᮊ', latin: 'Ka', category: 'Ngalagena' },
  { aksara: 'ᮋ', latin: 'Qa', category: 'Ngalagena' },
  { aksara: 'ᮌ', latin: 'Ga', category: 'Ngalagena' },
  { aksara: 'ᮍ', latin: 'Nga', category: 'Ngalagena' },
  { aksara: 'ᮎ', latin: 'Ca', category: 'Ngalagena' },
  { aksara: 'ᮏ', latin: 'Ja', category: 'Ngalagena' },
  { aksara: 'ᮐ', latin: 'Za', category: 'Ngalagena' },
  { aksara: 'ᮑ', latin: 'Nya', category: 'Ngalagena' },
  { aksara: 'ᮒ', latin: 'Ta', category: 'Ngalagena' },
  { aksara: 'ᮓ', latin: 'Da', category: 'Ngalagena' },
  { aksara: 'ᮔ', latin: 'Na', category: 'Ngalagena' },
  { aksara: 'ᮕ', latin: 'Pa', category: 'Ngalagena' },
  { aksara: 'ᮖ', latin: 'Fa', category: 'Ngalagena' },
  { aksara: 'ᮗ', latin: 'Va', category: 'Ngalagena' },
  { aksara: 'ᮘ', latin: 'Ba', category: 'Ngalagena' },
  { aksara: 'ᮙ', latin: 'Ma', category: 'Ngalagena' },
  { aksara: 'ᮚ', latin: 'Ya', category: 'Ngalagena' },
  { aksara: 'ᮛ', latin: 'Ra', category: 'Ngalagena' },
  { aksara: 'ᮜ', latin: 'La', category: 'Ngalagena' },
  { aksara: 'ᮝ', latin: 'Wa', category: 'Ngalagena' },
  { aksara: 'ᮞ', latin: 'Sa', category: 'Ngalagena' },
  { aksara: 'ᮟ', latin: 'Xa', category: 'Ngalagena' },
  { aksara: 'ᮠ', latin: 'Ha', category: 'Ngalagena' },
  { aksara: 'ᮄ', latin: 'I', category: 'Ngalagena' },
  { aksara: 'ᮅ', latin: 'U', category: 'Ngalagena' },
  { aksara: 'ᮆ', latin: 'E', category: 'Ngalagena' },
  { aksara: 'ᮇ', latin: 'O', category: 'Ngalagena' },
  { aksara: 'ᮈ', latin: 'É', category: 'Ngalagena' },
  { aksara: 'ᮉ', latin: 'Eu', category: 'Ngalagena' },
  { aksara: 'ᮮ', latin: 'Ng', category: 'Ngalagena' },
  { aksara: 'ᮯ', latin: 'R', category: 'Ngalagena' },
];

// Mapping untuk transliterasi Latin ke Aksara
export const latinToAksaraMap: Record<string, string> = {
  'a': 'ᮃ',
  'ka': 'ᮊ',
  'qa': 'ᮋ',
  'ga': 'ᮌ',
  'nga': 'ᮍ',
  'ca': 'ᮎ',
  'ja': 'ᮏ',
  'za': 'ᮐ',
  'nya': 'ᮑ',
  'ta': 'ᮒ',
  'da': 'ᮓ',
  'na': 'ᮔ',
  'pa': 'ᮕ',
  'fa': 'ᮖ',
  'va': 'ᮗ',
  'ba': 'ᮘ',
  'ma': 'ᮙ',
  'ya': 'ᮚ',
  'ra': 'ᮛ',
  'la': 'ᮜ',
  'wa': 'ᮝ',
  'sa': 'ᮞ',
  'xa': 'ᮟ',
  'ha': 'ᮠ',
  'i': 'ᮄ',
  'u': 'ᮅ',
  'e': 'ᮆ',
  'o': 'ᮇ',
  'é': 'ᮈ',
  'eu': 'ᮉ',
  'ng': 'ᮮ',
  'r': 'ᮯ',
};

// Mapping untuk transliterasi Aksara ke Latin
export const aksaraToLatinMap: Record<string, string> = {
  'ᮃ': 'a',
  'ᮊ': 'ka',
  'ᮋ': 'qa',
  'ᮌ': 'ga',
  'ᮍ': 'nga',
  'ᮎ': 'ca',
  'ᮏ': 'ja',
  'ᮐ': 'za',
  'ᮑ': 'nya',
  'ᮒ': 'ta',
  'ᮓ': 'da',
  'ᮔ': 'na',
  'ᮕ': 'pa',
  'ᮖ': 'fa',
  'ᮗ': 'va',
  'ᮘ': 'ba',
  'ᮙ': 'ma',
  'ᮚ': 'ya',
  'ᮛ': 'ra',
  'ᮜ': 'la',
  'ᮝ': 'wa',
  'ᮞ': 'sa',
  'ᮟ': 'xa',
  'ᮠ': 'ha',
  'ᮄ': 'i',
  'ᮅ': 'u',
  'ᮆ': 'e',
  'ᮇ': 'o',
  'ᮈ': 'é',
  'ᮉ': 'eu',
  'ᮮ': 'ng',
  'ᮯ': 'r',
};

// Data untuk Quiz
export const quizData = [
  {
    id: 1,
    aksara: 'ᮊ',
    correctAnswer: 'Ka',
    options: ['Ka', 'Ga', 'Na', 'Ra']
  },
  {
    id: 2,
    aksara: 'ᮔ',
    correctAnswer: 'Na',
    options: ['Na', 'Ma', 'La', 'Wa']
  },
  {
    id: 3,
    aksara: 'ᮛ',
    correctAnswer: 'Ra',
    options: ['Ra', 'La', 'Wa', 'Ya']
  },
  {
    id: 4,
    aksara: 'ᮎ',
    correctAnswer: 'Ca',
    options: ['Ca', 'Ja', 'Sa', 'Ta']
  },
  {
    id: 5,
    aksara: 'ᮘ',
    correctAnswer: 'Ba',
    options: ['Ba', 'Pa', 'Ma', 'Wa']
  },
  {
    id: 6,
    aksara: 'ᮍ',
    correctAnswer: 'Nga',
    options: ['Nga', 'Na', 'Ma', 'Nya']
  },
  {
    id: 7,
    aksara: 'ᮞ',
    correctAnswer: 'Sa',
    options: ['Sa', 'Xa', 'Ha', 'Ca']
  },
  {
    id: 8,
    aksara: 'ᮌ',
    correctAnswer: 'Ga',
    options: ['Ga', 'Ka', 'Nga', 'Ha']
  },
  {
    id: 9,
    aksara: 'ᮜ',
    correctAnswer: 'La',
    options: ['La', 'Ra', 'Wa', 'Ya']
  },
  {
    id: 10,
    aksara: 'ᮙ',
    correctAnswer: 'Ma',
    options: ['Ma', 'Ba', 'Pa', 'Wa']
  }
];
