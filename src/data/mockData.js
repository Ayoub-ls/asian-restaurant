import plate1 from '../assets/plate1.png';
import plate2 from '../assets/plate2.png';
import plate3 from '../assets/plate3.png';
import plate4 from '../assets/plate4.png';
import plate5 from '../assets/plate5.png';
import plate6 from '../assets/plate6.png';
import plate7 from '../assets/plate7.png';
import plate8 from '../assets/plate8.png';
import plate9 from '../assets/plate9.png';
import plate10 from '../assets/plate10.png';
import plate11 from '../assets/plate11.png';
import plate12 from '../assets/plate12.png';
import plate13 from '../assets/plate13.png';
import plate14 from '../assets/plate14.png';

export const menuCategories = ["SUSHI & SASHIMI", "SMALL PLATES", "MAIN COURSES", "CHEF'S SIGNATURE", "DESSERTS", "LIBATIONS"];

export const menuItems = [
  {
    id: 1,
    title: "Bluefin Tuna Nigiri",
    price: "$28",
    description: "Three pieces of fatty Otoro, aged for 7 days, served with house-made smoked soy.",
    image: plate1,
    badge: "CHEF SPECIAL",
    category: "SUSHI & SASHIMI"
  },
  {
    id: 2,
    title: "Dragon's Breath",
    price: "$24",
    description: "Spicy tuna, tempura crunch, topped with charred unagi and sriracha pearls.",
    image: plate2,
    badge: "NEW",
    category: "SUSHI & SASHIMI"
  },
  {
    id: 3,
    title: "Hokkaido Scallop",
    price: "$32",
    description: "Thinly sliced sea scallops from Hokkaido, yuzu zest, and Himalayan pink salt.",
    image: plate3,
    category: "SUSHI & SASHIMI"
  },
  {
    id: 4,
    title: "Wagyu Nigiri",
    price: "$45",
    description: "A5 Miyazaki Wagyu, lightly torched, topped with fresh black truffle shavings.",
    image: plate4,
    category: "SUSHI & SASHIMI"
  },
  {
    id: 5,
    title: "Signature Miso Black Cod",
    price: "$58",
    description: "Marinated for 72 hours in Saikyo Miso, charred over binchotan charcoal.",
    image: plate8, // Assuming 8 is a main dish
    badge: "THE AVENUE ICON",
    category: "MAIN COURSES"
  },
  {
    id: 6,
    title: "Shiso Duck Breast",
    price: "$42",
    description: "Pan-seared maple leaf duck, shiso chimichurri, and roasted heirloom carrots.",
    image: plate5,
    category: "MAIN COURSES"
  },
  {
    id: 7,
    title: "48-Hour Short Rib",
    price: "$52",
    description: "Slow-cooked prime rib, soy-honey reduction, and parsnip silk puree.",
    image: plate6,
    category: "MAIN COURSES"
  },
  {
    id: 8,
    title: "Truffle Forest Rice",
    price: "$36",
    description: "Koshihikari rice, wild matsutake mushrooms, and fresh shaved summer truffle.",
    image: plate7,
    category: "MAIN COURSES"
  },
  {
    id: 9,
    title: "Charred Edamame",
    price: "$12",
    description: "Wok-fired with house-made chili garlic oil and smoked Maldon sea salt flakes.",
    image: plate9,
    badge: "POPULAR",
    category: "SMALL PLATES"
  },
  {
    id: 10,
    title: "Crispy Rock Shrimp",
    price: "$18",
    description: "Tempura fried shrimp, creamy spicy yuzu mayo, endive leaves.",
    image: plate10,
    category: "SMALL PLATES"
  },
  {
    id: 11,
    title: "Yellowtail Jalapeño",
    price: "$22",
    description: "Six pieces of hamachi, ponzu, serrano pepper, micro cilantro.",
    image: plate11,
    category: "SMALL PLATES"
  },
  {
    id: 12,
    title: "Black Gold Gyoza",
    price: "$26",
    description: "Handmade Wagyu beef dumplings with truffle gold leaf infusion.",
    image: plate12,
    category: "SMALL PLATES"
  },
  {
    id: 13,
    title: "Matcha Lava Cake",
    price: "$16",
    description: "Warm molten matcha center, accompanied by black sesame ice cream.",
    image: plate13,
    category: "DESSERTS"
  },
  {
    id: 14,
    title: "Kyoto Old Fashioned",
    price: "$18",
    description: "Japanese whisky, smoked cherry wood, Okinawa brown sugar.",
    image: plate14,
    category: "LIBATIONS"
  }
];
