export type SpiceLevel = 0 | 1 | 2 | 3 | "mild" | "medium" | "spicy"
export type DietType = "veg" | "non-veg"
export type Category = "Starters" | "Main Course" | "Breads" | "Desserts" | "Beverages"
export type Language = "en" | "hi" | "mr"

export interface NutritionInfo {
  kcal: number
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
  name: string
  category: Category
  spiceLevel: SpiceLevel
  description: string
  ingredients: string
  price: number
  dietType: DietType
  image: string
  taste?: string
  tasteProfile?: Record<string, number>
  isGuestFavorite?: boolean
  isChefSpecial?: boolean
  isTrending?: boolean
  serves?: number
  nutrition?: NutritionInfo
  healthBenefits?: HealthBenefit[]
  chefsNote?: Record<Language, string>
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Paneer Tikka",
    category: "Starters",
    spiceLevel: 2,
    description: "Fresh paneer cubes marinated in spiced yogurt and grilled to smoky perfection",
    ingredients: "Paneer, Yogurt, Bell Peppers, Spices, Lemon",
    taste: "Smoky & Tangy",
    tasteProfile: { smoky: 90, tangy: 65, creamy: 40 },
    isChefSpecial: true,
    price: 280,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400",
    serves: 2,
    nutrition: { kcal: 320, protein: 18, fat: 22, carbs: 12, fibre: 2 },
  },
  {
    id: "2",
    name: "Samosa (2 pcs)",
    category: "Starters",
    spiceLevel: 2,
    description: "Crispy golden pastry filled with spiced potatoes and peas, served with mint chutney",
    ingredients: "Potato, Peas, Spices, Flour",
    taste: "Crispy & Savory",
    isGuestFavorite: true,
    price: 80,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    serves: 1,
    nutrition: { kcal: 260, protein: 5, fat: 14, carbs: 30, fibre: 3 },
  },
  {
    id: "3",
    name: "Chicken Tikka",
    category: "Starters",
    spiceLevel: 2,
    description: "Tender chicken pieces marinated in aromatic spices and grilled in tandoor",
    ingredients: "Chicken, Yogurt, Spices, Lemon",
    taste: "Smoky & Spiced",
    isTrending: true,
    price: 320,
    dietType: "non-veg",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400",
    serves: 1,
    nutrition: { kcal: 300, protein: 28, fat: 14, carbs: 10, fibre: 1 },
  },
  {
    id: "4",
    name: "Butter Chicken",
    category: "Main Course",
    spiceLevel: 1,
    description: "Tender chicken in velvety tomato cream gravy, slow cooked with aromatic spices",
    ingredients: "Chicken, Tomato, Cream, Butter, Spices",
    taste: "Rich & Creamy",
    tasteProfile: { creamy: 95, rich: 85 },
    isGuestFavorite: true,
    price: 340,
    dietType: "non-veg",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
    serves: 2,
    nutrition: { kcal: 380, protein: 28, fat: 24, carbs: 14, fibre: 2 },
  },
  {
    id: "5",
    name: "Dal Makhani",
    category: "Main Course",
    spiceLevel: 1,
    description: "Black lentils slow cooked overnight with butter and cream for deep comforting richness",
    ingredients: "Black Lentils, Butter, Cream, Tomato, Spices",
    taste: "Buttery & Comforting",
    isTrending: true,
    price: 220,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
    serves: 2,
    nutrition: { kcal: 350, protein: 15, fat: 14, carbs: 42, fibre: 8 },
  },
  {
    id: "6",
    name: "Palak Paneer",
    category: "Main Course",
    spiceLevel: 2,
    description: "Fresh cottage cheese cubes in smooth spiced spinach gravy",
    ingredients: "Paneer, Spinach, Onion, Tomato, Spices",
    taste: "Creamy & Earthy",
    isChefSpecial: true,
    price: 260,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    serves: 2,
    nutrition: { kcal: 280, protein: 16, fat: 18, carbs: 16, fibre: 4 },
  },
  {
    id: "7",
    name: "Chicken Biryani",
    category: "Main Course",
    spiceLevel: 3,
    description: "Fragrant basmati rice layered with spiced chicken, cooked dum style for maximum flavor",
    ingredients: "Basmati Rice, Chicken, Saffron, Spices, Onion",
    taste: "Aromatic & Flavorful",
    isGuestFavorite: true,
    isTrending: true,
    price: 380,
    dietType: "non-veg",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    serves: 2,
    nutrition: { kcal: 520, protein: 32, fat: 18, carbs: 58, fibre: 3 },
  },
  {
    id: "8",
    name: "Butter Naan",
    category: "Breads",
    spiceLevel: 0,
    description: "Soft leavened bread baked fresh in tandoor, brushed with butter",
    ingredients: "Flour, Butter, Yeast, Salt",
    taste: "Soft & Buttery",
    isGuestFavorite: true,
    price: 60,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
    serves: 1,
    nutrition: { kcal: 220, protein: 6, fat: 7, carbs: 34, fibre: 1 },
  },
  {
    id: "9",
    name: "Garlic Naan",
    category: "Breads",
    spiceLevel: 0,
    description: "Tandoor baked bread topped with fresh garlic and coriander butter",
    ingredients: "Flour, Garlic, Butter, Coriander",
    taste: "Garlicky & Buttery",
    price: 70,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
    serves: 1,
    nutrition: { kcal: 240, protein: 7, fat: 8, carbs: 36, fibre: 1 },
  },
  {
    id: "10",
    name: "Gulab Jamun",
    category: "Desserts",
    spiceLevel: 0,
    description: "Soft milk solid dumplings soaked in rose flavored sugar syrup, served warm",
    ingredients: "Milk Solids, Sugar, Rose Water, Cardamom",
    taste: "Sweet & Syrupy",
    isGuestFavorite: true,
    price: 120,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    serves: 1,
    nutrition: { kcal: 180, protein: 4, fat: 8, carbs: 24, fibre: 0 },
  },
  {
    id: "11",
    name: "Kulfi",
    category: "Desserts",
    spiceLevel: 0,
    description: "Traditional Indian ice cream made with condensed milk, pistachio and cardamom",
    ingredients: "Milk, Pistachio, Cardamom, Sugar",
    taste: "Creamy & Nutty",
    price: 100,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400",
    serves: 1,
    nutrition: { kcal: 210, protein: 6, fat: 10, carbs: 26, fibre: 0 },
  },
  {
    id: "12",
    name: "Mango Lassi",
    category: "Beverages",
    spiceLevel: 0,
    description: "Thick creamy yogurt drink blended with sweet Alphonso mango pulp",
    ingredients: "Yogurt, Mango, Sugar, Cardamom",
    taste: "Sweet & Refreshing",
    isTrending: true,
    price: 120,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400",
    serves: 1,
    nutrition: { kcal: 180, protein: 6, fat: 4, carbs: 32, fibre: 1 },
  },
  {
    id: "13",
    name: "Masala Chai",
    category: "Beverages",
    spiceLevel: 1,
    description: "Aromatic Indian spiced tea brewed with ginger, cardamom and cinnamon",
    ingredients: "Tea, Milk, Ginger, Cardamom, Cinnamon",
    taste: "Aromatic & Spiced",
    price: 60,
    dietType: "veg",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400",
    serves: 1,
    nutrition: { kcal: 80, protein: 3, fat: 3, carbs: 12, fibre: 0 },
  },
]

export const categories: Category[] = [
  "Starters",
  "Main Course",
  "Breads",
  "Desserts",
  "Beverages",
]

export const categoryLabels: Record<Category, Record<Language, string>> = {
  Starters: { en: "Starters", hi: "Starters", mr: "Starters" },
  "Main Course": { en: "Main Course", hi: "मुख्य व्यंजन", mr: "मुख्य कोर्स" },
  Desserts: { en: "Desserts", hi: "मिठाई", mr: "गोड पदार्थ" },
  Breads: { en: "Breads", hi: "Breads", mr: "Breads" },
  Beverages: { en: "Beverages", hi: "Beverages", mr: "Beverages" },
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
