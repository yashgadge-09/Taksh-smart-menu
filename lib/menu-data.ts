export type SpiceLevel = "mild" | "medium" | "spicy"
export type DietType = "veg" | "non-veg"
export type Category = "Starter" | "Main Course" | "Desserts" | "Cold Drinks" | "Breakfast"
export type Language = "en" | "hi" | "mr"

export interface NutritionInfo {
  calories: number
  protein: number
  fat: number
  carbs: number
  fibre: number
}

export interface HealthBenefit {
  title: Record<Language, string>
  description: Record<Language, string>
}

export interface MenuItem {
  id: string
  name: Record<Language, string>
  category: Category
  spiceLevel: SpiceLevel
  taste: Record<Language, string>
  ingredients: Record<Language, string>
  price: number
  dietType: DietType
  image: string
  popular?: boolean
  serves?: number
  nutrition: NutritionInfo
  healthBenefits: HealthBenefit[]
  chefsNote: Record<Language, string>
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: { en: "Paneer Tikka", hi: "पनीर टिक्का", mr: "पनीर टिक्का" },
    category: "Starter",
    spiceLevel: "medium",
    taste: { en: "Smoky & Tangy", hi: "धुएँदार और खट्टा", mr: "धुरकट आणि आंबट" },
    ingredients: {
      en: "Paneer, Bell Peppers, Yogurt, Spices",
      hi: "पनीर, शिमला मिर्च, दही, मसाले",
      mr: "पनीर, ढोबळी मिरची, दही, मसाले",
    },
    price: 280,
    dietType: "veg",
    image: "/images/paneer-tikka.jpg",
    popular: true,
    serves: 2,
    nutrition: { calories: 320, protein: 22, fat: 18, carbs: 14, fibre: 3 },
    chefsNote: {
      en: "Soft paneer cubes marinated in yogurt and traditional spices, then grilled until lightly charred. A perfect balance of smoky, tangy, and creamy flavours that melt in your mouth.",
      hi: "दही और पारंपरिक मसालों में मैरीनेट किए गए मुलायम पनीर के टुकड़े, फिर हल्का सा जलने तक ग्रिल किए गए। धुएँदार, खट्टे और मलाईदार स्वादों का एक आदर्श संतुलन जो मुँह में घुल जाए।",
      mr: "दही आणि पारंपरिक मसाल्यांमध्ये मॅरिनेट केलेले मऊ पनीर तुकडे, हलके भाजलेले. धुरकट, आंबट आणि मलईदार चवींचा उत्तम समतोल जो तोंडात विरघळतो.",
    },
    healthBenefits: [
      {
        title: { en: "Paneer", hi: "पनीर", mr: "पनीर" },
        description: { en: "high in protein and calcium", hi: "प्रोटीन और कैल्शियम से भरपूर", mr: "प्रथिने आणि कॅल्शियमचा उत्तम स्रोत" },
      },
      {
        title: { en: "Bell Peppers", hi: "शिमला मिर्च", mr: "ढोबळी मिरची" },
        description: { en: "rich in vitamin C and antioxidants", hi: "विटामिन C और एंटीऑक्सीडेंट से भरपूर", mr: "व्हिटॅमिन C आणि अँटिऑक्सिडंट्सने समृद्ध" },
      },
      {
        title: { en: "Spices", hi: "मसाले", mr: "मसाले" },
        description: { en: "rich in antioxidants", hi: "एंटीऑक्सीडेंट से भरपूर", mr: "अँटिऑक्सिडंट्सने समृद्ध" },
      },
    ],
  },
  {
    id: "2",
    name: { en: "Samosa", hi: "समोसा", mr: "समोसा" },
    category: "Starter",
    spiceLevel: "mild",
    taste: { en: "Crispy & Savory", hi: "कुरकुरा और नमकीन", mr: "कुरकुरीत आणि चमचमीत" },
    ingredients: {
      en: "Potatoes, Peas, Cumin, Pastry Shell",
      hi: "आलू, मटर, जीरा, परत",
      mr: "बटाटे, वाटाणे, जिरे, पारी",
    },
    price: 120,
    dietType: "veg",
    image: "/images/samosa.jpg",
    popular: true,
    serves: 2,
    nutrition: { calories: 260, protein: 5, fat: 14, carbs: 30, fibre: 3 },
    chefsNote: {
      en: "Golden, flaky pastry shells stuffed with a spiced potato and pea filling, deep-fried to perfection. Served with our house-made mint chutney for a classic street-food experience.",
      hi: "मसालेदार आलू और मटर की भरावन से भरी सुनहरी, परतदार पेस्ट्री शेल, पूर्णता तक तली हुई। क्लासिक स्ट्रीट फ़ूड अनुभव के लिए हमारी घर की बनी पुदीने की चटनी के साथ परोसा जाता है।",
      mr: "मसालेदार बटाटा आणि वाटाणे भरलेल्या सोनेरी, परतदार पारी, परिपूर्ण तळलेले. क्लासिक स्ट्रीट फूड अनुभवासाठी आमच्या घरगुती पुदिना चटणीसोबत सर्व्ह केले.",
    },
    healthBenefits: [
      {
        title: { en: "Potatoes", hi: "आलू", mr: "बटाटे" },
        description: { en: "good source of potassium and vitamin B6", hi: "पोटेशियम और विटामिन B6 का अच्छा स्रोत", mr: "पोटॅशियम आणि व्हिटॅमिन B6 चा चांगला स्रोत" },
      },
      {
        title: { en: "Peas", hi: "मटर", mr: "वाटाणे" },
        description: { en: "high in fibre and plant protein", hi: "फाइबर और प्लांट प्रोटीन से भरपूर", mr: "फायबर आणि वनस्पती प्रथिनांनी समृद्ध" },
      },
      {
        title: { en: "Cumin", hi: "जीरा", mr: "जिरे" },
        description: { en: "aids digestion", hi: "पाचन में सहायक", mr: "पचनास मदत करते" },
      },
    ],
  },
  {
    id: "3",
    name: { en: "Butter Chicken", hi: "बटर चिकन", mr: "बटर चिकन" },
    category: "Main Course",
    spiceLevel: "medium",
    taste: { en: "Rich & Creamy", hi: "समृद्ध और मलाईदार", mr: "समृद्ध आणि मलईदार" },
    ingredients: {
      en: "Chicken, Tomatoes, Butter, Cream, Spices",
      hi: "चिकन, टमाटर, मक्खन, क्रीम, मसाले",
      mr: "चिकन, टोमॅटो, लोणी, क्रीम, मसाले",
    },
    price: 380,
    dietType: "non-veg",
    image: "/images/butter-chicken.jpg",
    popular: true,
    serves: 2,
    nutrition: { calories: 490, protein: 32, fat: 28, carbs: 18, fibre: 2 },
    chefsNote: {
      en: "Tender chicken pieces simmered in a velvety tomato-butter sauce, finished with a swirl of fresh cream. Our signature recipe slow-cooked for hours to build layers of rich, comforting flavour.",
      hi: "मखमली टमाटर-मक्खन की ग्रेवी में पकाए गए मुलायम चिकन के टुकड़े, ताज़ी क्रीम से सजाए गए। समृद्ध, आरामदायक स्वाद बनाने के लिए हमारी सिग्नेचर रेसिपी घंटों तक धीमी आंच पर पकाई गई।",
      mr: "मखमली टोमॅटो-लोणी ग्रेव्हीमध्ये शिजवलेले मऊ चिकन तुकडे, ताज्या क्रीमने सजवलेले. समृद्ध, सुखदायक चव तयार करण्यासाठी आमची सिग्नेचर रेसिपी तासनतास मंद आचेवर शिजवलेली.",
    },
    healthBenefits: [
      {
        title: { en: "Chicken", hi: "चिकन", mr: "चिकन" },
        description: { en: "lean source of protein", hi: "प्रोटीन का उत्तम स्रोत", mr: "प्रथिनांचा उत्तम स्रोत" },
      },
      {
        title: { en: "Tomatoes", hi: "टमाटर", mr: "टोमॅटो" },
        description: { en: "rich in lycopene and vitamin C", hi: "लाइकोपीन और विटामिन C से भरपूर", mr: "लायकोपीन आणि व्हिटॅमिन C ने समृद्ध" },
      },
      {
        title: { en: "Spices", hi: "मसाले", mr: "मसाले" },
        description: { en: "anti-inflammatory properties", hi: "सूजन-रोधी गुण", mr: "दाहक-विरोधी गुणधर्म" },
      },
    ],
  },
  {
    id: "4",
    name: { en: "Chicken Biryani", hi: "चिकन बिरयानी", mr: "चिकन बिर्याणी" },
    category: "Main Course",
    spiceLevel: "spicy",
    taste: { en: "Aromatic & Flavorful", hi: "सुगंधित और स्वादिष्ट", mr: "सुगंधित आणि चविष्ट" },
    ingredients: {
      en: "Basmati Rice, Chicken, Saffron, Whole Spices",
      hi: "बासमती चावल, चिकन, केसर, साबुत मसाले",
      mr: "बासमती तांदूळ, चिकन, केशर, गरम मसाला",
    },
    price: 350,
    dietType: "non-veg",
    image: "/images/chicken-biryani.jpg",
    popular: true,
    serves: 2,
    nutrition: { calories: 516, protein: 18, fat: 16, carbs: 75, fibre: 4 },
    chefsNote: {
      en: "Fragrant basmati rice layered with succulent chicken, saffron, and whole spices, then slow-cooked in a sealed pot. Each grain carries the aroma of our secret spice blend passed down through generations.",
      hi: "रसीले चिकन, केसर और साबुत मसालों के साथ सुगंधित बासमती चावल की परतें, फिर बंद बर्तन में धीमी आंच पर पकाया गया। हर दाने में पीढ़ियों से चले आ रहे हमारे गुप्त मसालों की खुशबू है।",
      mr: "रसदार चिकन, केशर आणि गरम मसाल्यांसोबत सुगंधित बासमती तांदळाच्या परती, नंतर बंद भांड्यात मंद आचेवर शिजवलेले. प्रत्येक दाण्यात पिढ्यानपिढ्या चालत आलेल्या आमच्या गुप्त मसाल्यांचा सुगंध आहे.",
    },
    healthBenefits: [
      {
        title: { en: "Basmati Rice", hi: "बासमती चावल", mr: "बासमती तांदूळ" },
        description: { en: "low glycemic index, rich in B vitamins", hi: "कम ग्लाइसेमिक इंडेक्स, B विटामिन से भरपूर", mr: "कमी ग्लायसेमिक इंडेक्स, B व्हिटॅमिन्सने समृद���ध" },
      },
      {
        title: { en: "Saffron", hi: "केसर", mr: "केशर" },
        description: { en: "powerful antioxidant and mood enhancer", hi: "शक्तिशाली एंटीऑक्सीडेंट और मूड बढ़ाने वाला", mr: "शक्तिशाली अँटिऑक्सिडंट आणि मूड वाढवणारे" },
      },
      {
        title: { en: "Whole Spices", hi: "साबुत मसाले", mr: "गरम मसाला" },
        description: { en: "aids digestion and boosts metabolism", hi: "पाचन में सहायक और मेटाबॉलिज्म बढ़ाता है", mr: "पचनास मदत करते आणि चयापचय वाढवते" },
      },
    ],
  },
  {
    id: "5",
    name: { en: "Dal Makhani", hi: "दाल मखनी", mr: "दाल मखनी" },
    category: "Main Course",
    spiceLevel: "mild",
    taste: { en: "Buttery & Comforting", hi: "मक्खनदार और आरामदायक", mr: "लोणीयुक्त आणि सुखदायक" },
    ingredients: {
      en: "Black Lentils, Butter, Cream, Tomatoes",
      hi: "काली दाल, मक्खन, क्रीम, टमाटर",
      mr: "काळी डाळ, लोणी, क्रीम, टोमॅटो",
    },
    price: 260,
    dietType: "veg",
    image: "/images/dal-makhani.jpg",
    serves: 2,
    nutrition: { calories: 350, protein: 15, fat: 14, carbs: 42, fibre: 8 },
    chefsNote: {
      en: "Slow-simmered black lentils cooked overnight with butter and cream, creating a rich, velvety gravy. A comforting North Indian classic that warms the soul with every spoonful.",
      hi: "रात भर मक्खन और क्रीम के साथ धीमी आंच पर पकाई गई काली दाल, एक समृद्ध, मखमली ग्रेवी बनाती है। एक आरामदायक उत्तर भारतीय क्लासिक जो हर चम्मच से आत्मा को गर्माती है।",
      mr: "लोणी आणि क्रीमसोबत रात्रभर मंद आचेवर शिजवलेली काळी डाळ, समृद्ध, मखमली ग्रेव्ही तयार करते. एक सुखदायक उत्तर भारतीय क्लासिक जे प्रत्येक चमच्याने आत्मा उबदार करते.",
    },
    healthBenefits: [
      {
        title: { en: "Black Lentils", hi: "काली दाल", mr: "काळी डाळ" },
        description: { en: "excellent source of plant protein and iron", hi: "प्लांट प्रोटीन और आयरन का बेहतरीन स्रोत", mr: "वनस्पती प्रथिने आणि लोहाचा उत्तम स्रोत" },
      },
      {
        title: { en: "Tomatoes", hi: "टमाटर", mr: "टोमॅटो" },
        description: { en: "source of vitamins A and C", hi: "विटामिन A और C का स्रोत", mr: "व्हिटॅमिन A आणि C चा स्रोत" },
      },
    ],
  },
  {
    id: "6",
    name: { en: "Gulab Jamun", hi: "गुलाब जामुन", mr: "गुलाब जामुन" },
    category: "Desserts",
    spiceLevel: "mild",
    taste: { en: "Sweet & Syrupy", hi: "मीठा और रसीला", mr: "गोड आणि रसाळ" },
    ingredients: {
      en: "Milk Solids, Sugar Syrup, Cardamom, Rose Water",
      hi: "मावा, चीनी का शरबत, इलायची, गुलाब जल",
      mr: "मावा, साखरेचा पाक, वेलची, गुलाबपाणी",
    },
    price: 150,
    dietType: "veg",
    image: "/images/gulab-jamun.jpg",
    popular: true,
    serves: 1,
    nutrition: { calories: 380, protein: 6, fat: 12, carbs: 62, fibre: 1 },
    chefsNote: {
      en: "Soft, melt-in-your-mouth milk-solid dumplings, gently fried until golden and soaked in a fragrant cardamom and rose-scented sugar syrup. A timeless Indian dessert that ends every meal on a sweet note.",
      hi: "मुलायम, मुँह में घुलने वाले मावे के गोले, सुनहरे होने तक धीरे से तले और सुगंधित इलायची और गुलाब की खुशबू वाली चीनी की चाशनी में डूबे। एक कालातीत भारतीय मिठाई जो हर भोजन को मीठे नोट पर समाप्त करती है।",
      mr: "मऊ, तोंडात विरघळणारे मावा गोळे, सोनेरी होईपर्यंत हळूवार तळलेले आणि सुगंधित वेलची आणि गुलाबपाण्याच्या साखरेच्या पाकात भिजवलेले. एक कालातीत भारतीय गोड पदार्थ जो प्रत्येक जेवणाचा गोड शेवट करतो.",
    },
    healthBenefits: [
      {
        title: { en: "Milk Solids", hi: "मावा", mr: "मावा" },
        description: { en: "rich in calcium and protein", hi: "कैल्शियम और प्रोटीन से भरपूर", mr: "कॅल्शियम आणि प्रथिनांनी समृद्ध" },
      },
      {
        title: { en: "Cardamom", hi: "इलायची", mr: "वेलची" },
        description: { en: "aids digestion and freshens breath", hi: "पाचन में सहायक और सांस ताज़ा करे", mr: "पचनास मदत करते आणि श्वास ताजा करते" },
      },
    ],
  },
  {
    id: "7",
    name: { en: "Mango Lassi", hi: "मैंगो लस्सी", mr: "आंबा लस्सी" },
    category: "Cold Drinks",
    spiceLevel: "mild",
    taste: { en: "Sweet & Refreshing", hi: "मीठा और ताज़ा", mr: "गोड आणि ताजेतवाने" },
    ingredients: {
      en: "Yogurt, Mango Pulp, Sugar, Cardamom",
      hi: "दही, आम का गूदा, चीनी, इलायची",
      mr: "दही, आंबा पल्प, साखर, वेलची",
    },
    price: 130,
    dietType: "veg",
    image: "/images/mango-lassi.jpg",
    serves: 1,
    nutrition: { calories: 220, protein: 8, fat: 4, carbs: 38, fibre: 1 },
    chefsNote: {
      en: "Thick, creamy yogurt blended with ripe Alphonso mango pulp and a hint of cardamom. A refreshing companion to any spicy meal, or simply the perfect way to cool down.",
      hi: "पके अल्फांसो आम के गूदे और इलायची के स्पर्श के साथ गाढ़ा, मलाईदार दही मिलाकर बनाया गया। किसी भी मसालेदार भोजन का ताज़ा साथी, या बस ठंडक पाने का सही तरीका।",
      mr: "पिकलेल्या अल्फोन्सो आंबा पल्प आणि वेलचीच्या स्पर्शासोबत जाड, मलईदार दही मिसळलेले. कोणत्याही मसालेदार जेवणासोबत ताजेतवाने साथीदार, किंवा थंडावा मिळवण्याचा उत्तम मार्ग.",
    },
    healthBenefits: [
      {
        title: { en: "Yogurt", hi: "दही", mr: "दही" },
        description: { en: "rich in probiotics, good for gut health", hi: "प्रोबायोटिक्स से भरपूर, पेट के लिए अच्छा", mr: "प्रोबायोटिक्सने समृद्ध, पोटासाठी चांगले" },
      },
      {
        title: { en: "Mango", hi: "आम", mr: "आंबा" },
        description: { en: "high in vitamin A and vitamin C", hi: "विटामिन A और C से भरपूर", mr: "व्हिटॅमिन A आणि C ने समृद्ध" },
      },
    ],
  },
  {
    id: "8",
    name: { en: "Fresh Lime Soda", hi: "फ्रेश लाइम सोडा", mr: "फ्रेश लाइम सोडा" },
    category: "Cold Drinks",
    spiceLevel: "mild",
    taste: { en: "Tangy & Fizzy", hi: "खट्टा और फ़िज़ी", mr: "आंबट आणि फिझी" },
    ingredients: {
      en: "Fresh Lime, Soda Water, Sugar, Mint",
      hi: "ताज़ा नींबू, सोडा पानी, चीनी, पुदीना",
      mr: "ताजे लिंबू, सोडा पाणी, साखर, पुदिना",
    },
    price: 90,
    dietType: "veg",
    image: "/images/lime-soda.jpg",
    serves: 1,
    nutrition: { calories: 90, protein: 0, fat: 0, carbs: 22, fibre: 0 },
    chefsNote: {
      en: "Hand-squeezed fresh lime mixed with chilled soda and a touch of rock salt. Simple, zingy, and incredibly refreshing - the ultimate thirst-quencher on a warm day.",
      hi: "हाथ से निचोड़ा हुआ ताज़ा नींबू ठंडे सोडे और काले नमक के स्पर्श के साथ मिलाया गया। सरल, तीखा और अविश्वसनीय रूप से ताज़ा - गर्म दिन में प्यास बुझाने का सबसे अच्छा तरीका।",
      mr: "हाताने पिळलेले ताजे लिंबू थंड सोड्यात आणि सैंधव मिठाच्या स्पर्शासोबत मिसळलेले. साधे, चमचमीत आणि अत्यंत ताजेतवाने - उबदार दिवशी तहान भागवणारे सर्वोत्तम पेय.",
    },
    healthBenefits: [
      {
        title: { en: "Lime", hi: "नींबू", mr: "लिंबू" },
        description: { en: "high in vitamin C, aids hydration", hi: "विटामिन C से भरपूर, हाइड्रेशन में सहायक", mr: "व्हिटॅमिन C ने समृद्ध, हायड्रेशनला मदत" },
      },
      {
        title: { en: "Mint", hi: "पुदीना", mr: "पुदिना" },
        description: { en: "soothes digestion and refreshes", hi: "पाचन को शांत करता है और ताज़ा करता है", mr: "पचन शांत करते आणि ताजेतवाने करते" },
      },
    ],
  },
  {
    id: "9",
    name: { en: "Masala Dosa", hi: "मसाला डोसा", mr: "मसाला डोसा" },
    category: "Breakfast",
    spiceLevel: "medium",
    taste: { en: "Crispy & Spiced", hi: "कुरकुरा और मसालेदार", mr: "कुरकुरीत आणि मसालेदार" },
    ingredients: {
      en: "Rice Batter, Potato Filling, Sambar, Chutney",
      hi: "चावल का घोल, आलू भरना, सांभर, चटनी",
      mr: "तांदळाचे पीठ, बटाटा भरण, सांभर, चटणी",
    },
    price: 180,
    dietType: "veg",
    image: "/images/masala-dosa.jpg",
    popular: true,
    serves: 1,
    nutrition: { calories: 340, protein: 8, fat: 10, carbs: 55, fibre: 4 },
    chefsNote: {
      en: "A thin, golden-crisp rice crepe spread with spiced potato filling, served with aromatic sambar and fresh coconut chutney. A beloved South Indian breakfast that delivers crunch and warmth in every bite.",
      hi: "मसालेदार आलू की भरावन से भरा पतला, सुनहरा-कुरकुरा चावल का डोसा, सुगंधित सांभर और ताज़ी नारियल चटनी के साथ परोसा जाता है। एक लोकप्रिय दक्षिण भारतीय नाश्ता जो हर बाइट में कुरकुरापन और गर्माहट देता है।",
      mr: "मसालेदार बटाटा भरणासोबत पातळ, सोनेरी-कुरकुरीत तांदळाचा डोसा, सुगंधित सांभर आणि ताज्या नारळ चटणीसोबत सर्व्ह केलेला. एक प्रिय दक्षिण भारतीय नाश्ता जो प्रत्येक चाव्यात कुरकुरीतपणा आणि उबदारपणा देतो.",
    },
    healthBenefits: [
      {
        title: { en: "Rice Batter", hi: "चावल का घोल", mr: "तांदळाचे पीठ" },
        description: { en: "fermented, good for gut health", hi: "किण्वित, पेट के लिए अच्छा", mr: "आंबवलेले, पोटासाठी चांगले" },
      },
      {
        title: { en: "Potatoes", hi: "आलू", mr: "बटाटा" },
        description: { en: "source of energy and potassium", hi: "ऊर्जा ���र पोटेशियम का स्रोत", mr: "ऊर्जा आणि पोटॅशियमचा स्रोत" },
      },
      {
        title: { en: "Sambar", hi: "सांभर", mr: "सांभर" },
        description: { en: "lentils and vegetables provide balanced nutrition", hi: "दाल और सब्जियाँ संतुलित पोषण देती हैं", mr: "डाळ आणि भाज्या संतुलित पोषण देतात" },
      },
    ],
  },
  {
    id: "10",
    name: { en: "Poha", hi: "पोहा", mr: "पोहे" },
    category: "Breakfast",
    spiceLevel: "mild",
    taste: { en: "Light & Flavorful", hi: "हल्का और स्वादिष्ट", mr: "हलका आणि चविष्ट" },
    ingredients: {
      en: "Flattened Rice, Onions, Peanuts, Turmeric",
      hi: "पोहा, प्याज़, मूंगफली, हल्दी",
      mr: "पोहे, कांदा, शेंगदाणे, हळद",
    },
    price: 120,
    dietType: "veg",
    image: "/images/poha.jpg",
    serves: 1,
    nutrition: { calories: 280, protein: 7, fat: 8, carbs: 46, fibre: 3 },
    chefsNote: {
      en: "Light, fluffy flattened rice tempered with mustard seeds, curry leaves, and crunchy peanuts, finished with a squeeze of fresh lemon. A wholesome Maharashtrian breakfast that is gentle on the stomach yet full of flavour.",
      hi: "सरसों के बीज, करी पत्ते और कुरकुरी मूंगफली के तड़के वाले हल्के, फूले हुए पोहे, ताज़े नींबू के निचोड़ के साथ। एक पौष्टिक महाराष्ट्रीयन नाश्ता जो पेट पर हल्का है पर स्वाद से भरपूर है।",
      mr: "मोहरी, कढीपत्ता आणि कुरकुरीत शेंगदाण्यांच्या फोडणीतले हलके, फुलके पोहे, ताज्या लिंबाच्या रसासोबत. एक पौष्टिक महाराष्ट्रीय नाश्ता जो पोटावर हलका पण चवीने भरलेला आहे.",
    },
    healthBenefits: [
      {
        title: { en: "Flattened Rice", hi: "पोहा", mr: "पोहे" },
        description: { en: "light on stomach, easy to digest", hi: "पेट पर हल्का, पचने में आसान", mr: "पोटावर हलके, पचायला सोपे" },
      },
      {
        title: { en: "Peanuts", hi: "मूंगफली", mr: "शेंगदाणे" },
        description: { en: "good source of healthy fats and protein", hi: "स्वस्थ वसा और प्रोटीन का अच्छा स्रोत", mr: "निरोगी स्निग्ध पदार्थ आणि प्रथिनांचा चांगला स्रोत" },
      },
      {
        title: { en: "Turmeric", hi: "हल्दी", mr: "हळद" },
        description: { en: "powerful anti-inflammatory properties", hi: "शक्तिशाली सूजन-रोधी गुण", mr: "शक्तिशाली दाहक-विरोधी गुणधर्म" },
      },
    ],
  },
]

export const categories: Category[] = [
  "Starter",
  "Main Course",
  "Desserts",
  "Cold Drinks",
  "Breakfast",
]

export const categoryLabels: Record<Category, Record<Language, string>> = {
  Starter: { en: "Starter", hi: "स्टार्टर", mr: "स्टार्टर" },
  "Main Course": { en: "Main Course", hi: "मुख्य व्यंजन", mr: "मुख्य कोर्स" },
  Desserts: { en: "Desserts", hi: "मिठाई", mr: "गोड पदार्थ" },
  "Cold Drinks": { en: "Cold Drinks", hi: "ठंडे पेय", mr: "थंड पेये" },
  Breakfast: { en: "Breakfast", hi: "नाश्ता", mr: "नाश्ता" },
}

export const uiStrings: Record<string, Record<Language, string>> = {
  searchPlaceholder: {
    en: "Search dishes...",
    hi: "व्यंजन खोजें...",
    mr: "पदार्थ शोधा...",
  },
  rateUs: {
    en: "Rate us on Google",
    hi: "Google पर हमें रेट करें",
    mr: "Google वर आम्हाला रेट करा",
  },
  ingredients: {
    en: "Ingredients",
    hi: "सामग्री",
    mr: "साहित्य",
  },
  noDishes: {
    en: "No dishes found",
    hi: "कोई व्यंजन नहीं मिला",
    mr: "कोणतेही पदार्थ सापडले नाहीत",
  },
  all: {
    en: "All",
    hi: "सभी",
    mr: "सर्व",
  },
  highlyReordered: {
    en: "Highly Reordered",
    hi: "बार-बार ऑर्डर किया गया",
    mr: "वारंवार ऑर्डर केलेले",
  },
  nutritionalInfo: {
    en: "Nutritional info*",
    hi: "पोषण संबंधी जानकारी*",
    mr: "पोषण माहिती*",
  },
  whatMakesHealthy: {
    en: "WHAT MAKES THIS HEALTHY",
    hi: "यह स्वस्थ क्यों है",
    mr: "हे आरोग्यदायी का आहे",
  },
  serves: {
    en: "Serves",
    hi: "सर्विंग",
    mr: "सर्व्हिंग",
  },
  people: {
    en: "people",
    hi: "लोग",
    mr: "लोक",
  },
  person: {
    en: "person",
    hi: "व्यक्ति",
    mr: "व्यक्ती",
  },
  calories: {
    en: "kcal",
    hi: "कैलोरी",
    mr: "कॅलरी",
  },
  protein: {
    en: "protein",
    hi: "प्रोटीन",
    mr: "प्रथिने",
  },
  fat: {
    en: "fat",
    hi: "वसा",
    mr: "स्निग्ध",
  },
  carbs: {
    en: "carbs",
    hi: "कार्ब्स",
    mr: "कार्ब्स",
  },
  fibre: {
    en: "fibre",
    hi: "फाइबर",
    mr: "फायबर",
  },
  chefsNote: {
    en: "Chef's Note",
    hi: "शेफ की टिप्पणी",
    mr: "शेफची टीप",
  },
}
