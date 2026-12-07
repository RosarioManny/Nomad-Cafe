// utils/menuHelpers.js
import menuItems from "../../../database/Menu/menuItems";

export const getMenuByCategory = (category) => {
  return menuItems.find(item => item.category === category);
};

export const getBagels = () => getMenuByCategory("Bagels");
export const getTravelerSandwich = () => getMenuByCategory("The Traveler Sandwich");
export const getSignatureDishes = () => getMenuByCategory("Signature Dishes");
export const getSandwiches = () => getMenuByCategory("Sandwiches");
export const getSandwichAddOns = () => getMenuByCategory("Sandwich Add-Ons");

export const getSides = () => getMenuByCategory("Sides");