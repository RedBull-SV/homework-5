const titles: Record<string, string> = {
  'Essence Mascara Lash Princess': 'Тушь для ресниц Essence Lash Princess',
  'Eyeshadow Palette with Mirror': 'Палетка теней с зеркалом',
  'Powder Canister': 'Пудреница',
  'Red Lipstick': 'Красная помада',
  'Red Nail Polish': 'Красный лак для ногтей',
  'Calvin Klein CK One': 'Туалетная вода Calvin Klein CK One',
  'Chanel Coco Noir Eau De': 'Парфюмерная вода Chanel Coco Noir',
  "Dior J'adore": "Духи Dior J'adore",
  'Dolce Shine Eau de': 'Парфюмерная вода Dolce Shine',
  'Gucci Bloom Eau de': 'Парфюмерная вода Gucci Bloom',
  'Annibale Colombo Bed': 'Кровать Annibale Colombo',
  'Annibale Colombo Sofa': 'Диван Annibale Colombo',
  'Bedside Table African Cherry': 'Прикроватная тумба «Африканская вишня»',
  'Knoll Saarinen Executive Conference Chair': 'Кресло для переговоров Knoll Saarinen Executive',
  'Wooden Bathroom Sink With Mirror': 'Деревянная раковина с зеркалом для ванной',
  Apple: 'Яблоко',
  'Beef Steak': 'Стейк из говядины',
  'Cat Food': 'Корм для кошек',
  'Chicken Meat': 'Куриное мясо',
  'Cooking Oil': 'Растительное масло',
  Cucumber: 'Огурец',
  'Dog Food': 'Корм для собак',
  Eggs: 'Яйца',
  'Fish Steak': 'Рыбный стейк',
  'Green Bell Pepper': 'Зелёный болгарский перец',
  'Green Chili Pepper': 'Зелёный перец чили',
  'Honey Jar': 'Банка мёда',
  'Ice Cream': 'Мороженое',
  Juice: 'Сок',
  Kiwi: 'Киви',
}

const categories: Record<string, string> = {
  beauty: 'Косметика',
  fragrances: 'Парфюмерия',
  furniture: 'Мебель',
  groceries: 'Продукты',
}

export function productTitle(title: string) {
  return titles[title] ?? title
}

export function categoryName(category: string) {
  return categories[category] ?? category
}
