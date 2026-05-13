export const RETRO_FILTERS = [
  { 
    name: 'Normal', 
    class: '', 
    canvas: 'none' 
  },
  { 
    name: 'Red Propaganda', 
    class: 'sepia-[0.4] saturate-200 contrast-125 hue-rotate-[-15deg]', 
    canvas: 'sepia(40%) saturate(200%) contrast(125%) hue-rotate(-15deg)' 
  },
  { 
    name: 'Newsprint', 
    class: 'grayscale contrast-150 brightness-110', 
    canvas: 'grayscale(100%) contrast(150%) brightness(110%)' 
  },
  { 
    name: 'Noir Film', 
    class: 'grayscale brightness-75 contrast-200', 
    canvas: 'grayscale(100%) brightness(75%) contrast(200%)' 
  },
  { 
    name: 'Vibrant Retro', 
    class: 'saturate-[2.5] contrast-[1.2] brightness-110', 
    canvas: 'saturate(250%) contrast(120%) brightness(110%)' 
  },
  { 
    name: 'Vintage 70s', 
    class: 'sepia-[0.6] saturate-[1.2] contrast-[0.9]', 
    canvas: 'sepia(60%) saturate(120%) contrast(90%)' 
  },
];

export const LAYOUTS = [
  { 
    name: 'Classic Strip', 
    id: 'strip', 
    desc: '4 Photos vertical strip with film borders',
    preview: '/previews/strip.png'
  },
  { 
    name: 'Daily News', 
    id: 'newspaper', 
    desc: 'Minimalist newspaper headline style',
    preview: '/previews/newspaper.png'
  },
  { 
    name: 'Purwokerto Times', 
    id: 'purwokerto', 
    desc: 'Vintage city gazette with map & details',
    preview: '/previews/purwokerto.png'
  },
  { 
    name: 'The 1975 Collage', 
    id: 'the1975', 
    desc: 'Artistic scrapbook with vinyl & lyrics',
    preview: '/previews/the1975.png'
  },
];
