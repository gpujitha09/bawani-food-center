// SAMPLE CONTENT: replace dishes, descriptions and prices with the real menu.
// - name and description are shown in English (en) and Telugu (te): change both
// - price is in rupees, numbers only
// - type is 'veg' or 'non-veg'
// - category must match an id in `categories`
// - image is a file inside public/ (4:3 photos of 800 x 600 or larger work best)
export const categories = [
  { id: 'noodles', name: { en: 'Noodles', te: 'నూడుల్స్' } },
  { id: 'manchuria', name: { en: 'Manchuria', te: 'మంచూరియా' } },
  { id: 'breads', name: { en: 'Indian Breads', te: 'రోటీలు, నాన్‌లు' } },
  { id: 'paneer', name: { en: 'Paneer Specials', te: 'పనీర్ స్పెషల్స్' } },
  { id: 'chicken', name: { en: 'Chicken Specials', te: 'చికెన్ స్పెషల్స్' } },
  { id: 'kebabs', name: { en: 'Kebabs', te: 'కబాబ్‌లు' } },
];

export const menuItems = [
  {
    id: 'veg-noodles',
    name: { en: 'Veg Noodles', te: 'వెజ్ నూడుల్స్' },
    description: {
      en: 'Noodles tossed on high heat with crunchy vegetables.',
      te: 'కరకరలాడే కూరగాయలతో పెద్ద మంటపై వేయించిన నూడుల్స్.',
    },
    price: 100,
    type: 'veg',
    category: 'noodles',
    image: 'images/menu/veg-noodles.webp',
  },
  {
    id: 'chicken-noodles',
    name: { en: 'Chicken Noodles', te: 'చికెన్ నూడుల్స్' },
    description: {
      en: 'Stir-fried noodles with chicken strips and spring onion.',
      te: 'చికెన్ ముక్కలు, ఉల్లికాడలు వేసి వేయించిన నూడుల్స్.',
    },
    price: 130,
    type: 'non-veg',
    category: 'noodles',
    image: 'images/menu/chicken-noodles.webp',
  },
  {
    id: 'veg-manchuria',
    name: { en: 'Veg Manchuria', te: 'వెజ్ మంచూరియా' },
    description: {
      en: 'Crisp fried vegetable balls with garlic and green chilli.',
      te: 'వెల్లుల్లి, పచ్చిమిర్చితో కరకరలాడే వెజిటబుల్ ఉండలు.',
    },
    price: 110,
    type: 'veg',
    category: 'manchuria',
    image: 'images/menu/veg-manchuria.webp',
  },
  {
    id: 'chicken-manchuria',
    name: { en: 'Chicken Manchuria', te: 'చికెన్ మంచూరియా' },
    description: {
      en: 'Chicken pieces in a glossy soy, garlic and chilli sauce.',
      te: 'సోయా, వెల్లుల్లి, మిర్చి సాస్‌లో కలిపిన చికెన్ ముక్కలు.',
    },
    price: 160,
    type: 'non-veg',
    category: 'manchuria',
    image: 'images/menu/chicken-manchuria.webp',
  },
  {
    id: 'rumali-roti',
    name: { en: 'Rumali Roti', te: 'రుమాలీ రోటీ' },
    description: {
      en: 'Soft, paper-thin roti, folded like a handkerchief.',
      te: 'రుమాలులా మడిచిన, పల్చని మెత్తని రోటీ.',
    },
    price: 25,
    type: 'veg',
    category: 'breads',
    image: 'images/menu/rumali-roti.webp',
  },
  {
    id: 'butter-naan',
    name: { en: 'Butter Naan', te: 'బటర్ నాన్' },
    description: {
      en: 'Pillowy naan brushed with butter and fresh herbs.',
      te: 'వెన్న రాసి, కొత్తిమీర చల్లిన మెత్తని నాన్.',
    },
    price: 40,
    type: 'veg',
    category: 'breads',
    image: 'images/menu/butter-naan.webp',
  },
  {
    id: 'paneer-curry',
    name: { en: 'Paneer Curry', te: 'పనీర్ కర్రీ' },
    description: {
      en: 'Soft paneer cubes in a creamy tomato gravy.',
      te: 'చిక్కని టమాటా గ్రేవీలో మెత్తని పనీర్ ముక్కలు.',
    },
    price: 180,
    type: 'veg',
    category: 'paneer',
    image: 'images/menu/paneer-curry.webp',
  },
  {
    id: 'paneer-tikka',
    name: { en: 'Paneer Tikka', te: 'పనీర్ టిక్కా' },
    description: {
      en: 'Spiced paneer and peppers, charred and served sizzling.',
      te: 'మసాలా పట్టించి కాల్చిన పనీర్, క్యాప్సికమ్, వేడివేడిగా.',
    },
    price: 200,
    type: 'veg',
    category: 'paneer',
    image: 'images/menu/paneer-tikka.webp',
  },
  {
    id: 'chicken-65',
    name: { en: 'Chicken 65', te: 'చికెన్ 65' },
    description: {
      en: 'Fiery fried chicken with onion, green chilli and lemon.',
      te: 'ఉల్లిపాయ, పచ్చిమిర్చి, నిమ్మకాయతో కారంగా వేయించిన చికెన్.',
    },
    price: 180,
    type: 'non-veg',
    category: 'chicken',
    image: 'images/menu/chicken-65.webp',
  },
  {
    id: 'butter-chicken',
    name: { en: 'Butter Chicken', te: 'బటర్ చికెన్' },
    description: {
      en: 'Tender chicken in a smooth, buttery tomato gravy.',
      te: 'వెన్నతో చేసిన టమాటా గ్రేవీలో మెత్తని చికెన్.',
    },
    price: 220,
    type: 'non-veg',
    category: 'chicken',
    image: 'images/menu/butter-chicken.webp',
  },
  {
    id: 'chicken-kebab',
    name: { en: 'Chicken Kebab', te: 'చికెన్ కబాబ్' },
    description: {
      en: 'Marinated chicken skewers grilled over hot coals.',
      te: 'మసాలాలో నానబెట్టి, నిప్పులపై కాల్చిన చికెన్ ముక్కలు.',
    },
    price: 190,
    type: 'non-veg',
    category: 'kebabs',
    image: 'images/menu/chicken-kebab.webp',
  },
  {
    id: 'seekh-kebab',
    name: { en: 'Seekh Kebab', te: 'సీక్ కబాబ్' },
    description: {
      en: 'Minced kebabs with herbs and spices, served with lemon.',
      te: 'మసాలాలు కలిపిన కీమా కబాబ్‌లు, నిమ్మకాయతో.',
    },
    price: 210,
    type: 'non-veg',
    category: 'kebabs',
    image: 'images/menu/seekh-kebab.webp',
  },
];
