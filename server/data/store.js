const menuCategories = [
  "SUSHI & SASHIMI", 
  "SMALL PLATES", 
  "MAIN COURSES", 
  "CHEF'S SIGNATURE", 
  "DESSERTS", 
  "LIBATIONS"
];

const menuItems = [
  { id: 1, title: "Bluefin Tuna Nigiri", price: "$28", description: "Three pieces of fatty Otoro, aged for 7 days, served with house-made smoked soy.", image: "plate1.png", badge: "CHEF SPECIAL", category: "SUSHI & SASHIMI" },
  { id: 2, title: "Dragon's Breath", price: "$24", description: "Spicy tuna, tempura crunch, topped with charred unagi and sriracha pearls.", image: "plate2.png", badge: "NEW", category: "SUSHI & SASHIMI" },
  { id: 3, title: "Hokkaido Scallop", price: "$32", description: "Thinly sliced sea scallops from Hokkaido, yuzu zest, and Himalayan pink salt.", image: "plate3.png", category: "SUSHI & SASHIMI" },
  { id: 4, title: "Wagyu Nigiri", price: "$45", description: "A5 Miyazaki Wagyu, lightly torched, topped with fresh black truffle shavings.", image: "plate4.png", category: "SUSHI & SASHIMI" },
  { id: 5, title: "Signature Miso Black Cod", price: "$58", description: "Marinated for 72 hours in Saikyo Miso, charred over binchotan charcoal.", image: "plate8.png", badge: "THE AVENUE ICON", category: "MAIN COURSES" },
  { id: 6, title: "Shiso Duck Breast", price: "$42", description: "Pan-seared maple leaf duck, shiso chimichurri, and roasted heirloom carrots.", image: "plate5.png", category: "MAIN COURSES" },
  { id: 7, title: "48-Hour Short Rib", price: "$52", description: "Slow-cooked prime rib, soy-honey reduction, and parsnip silk puree.", image: "plate6.png", category: "MAIN COURSES" },
  { id: 8, title: "Truffle Forest Rice", price: "$36", description: "Koshihikari rice, wild matsutake mushrooms, and fresh shaved summer truffle.", image: "plate7.png", category: "MAIN COURSES" },
  { id: 9, title: "Charred Edamame", price: "$12", description: "Wok-fired with house-made chili garlic oil and smoked Maldon sea salt flakes.", image: "plate9.png", badge: "POPULAR", category: "SMALL PLATES" },
  { id: 10, title: "Crispy Rock Shrimp", price: "$18", description: "Tempura fried shrimp, creamy spicy yuzu mayo, endive leaves.", image: "plate10.png", category: "SMALL PLATES" },
  { id: 11, title: "Yellowtail Jalapeño", price: "$22", description: "Six pieces of hamachi, ponzu, serrano pepper, micro cilantro.", image: "plate11.png", category: "SMALL PLATES" },
  { id: 12, title: "Black Gold Gyoza", price: "$26", description: "Handmade Wagyu beef dumplings with truffle gold leaf infusion.", image: "plate12.png", category: "SMALL PLATES" },
  { id: 13, title: "Matcha Lava Cake", price: "$16", description: "Warm molten matcha center, accompanied by black sesame ice cream.", image: "plate13.png", category: "DESSERTS" },
  { id: 14, title: "Kyoto Old Fashioned", price: "$18", description: "Japanese whisky, smoked cherry wood, Okinawa brown sugar.", image: "plate14.png", category: "LIBATIONS" }
];

module.exports = {
  menuCategories,
  menuItems
};
