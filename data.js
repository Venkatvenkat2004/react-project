// src/data.js

export const dishes = [
  {
    id: 1,
    name: "Tandoori Chicken",
    category: "North Indian",
    description:
      "Tandoori chicken is a dish made from chicken marinated in yogurt and spices.",
    image: "/images/image png",
  },
  {
    id: 2,
    name: "Dal Makhni",
    category: "North Indian",
    description: "Dal makhni is a lentil-based curry dish.",
    image: "/images/dalmakhni.jpg",
  },
  {
    id: 3,
    name: "Cabbage",
    category: "North Indian",
    description: "A simple cabbage-based dish.",
    image: "/images/cabbage.jpg",
  },
];

// ✅ also export ingredients
export const ingredients = [
  { id: 1, dishId: 1, name: "Chicken", quantity: "1kg" },
  { id: 2, dishId: 1, name: "Yogurt", quantity: "200g" },
  { id: 3, dishId: 1, name: "Spices", quantity: "50g" },
  { id: 4, dishId: 2, name: "Lentils", quantity: "500g" },
  { id: 5, dishId: 2, name: "Butter", quantity: "100g" },
  { id: 6, dishId: 3, name: "Cabbage", quantity: "1 medium" },
  { id: 7, dishId: 3, name: "Mustard Seeds", quantity: "10g" },
];
