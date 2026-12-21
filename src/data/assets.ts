import aboutFriendsImg from '../assets/images/about_friends_dining_1797833355992.jpg';
import dessertCroffleImg from '../assets/images/food_dessert_croffle_1797833356052.jpg';
import icedCoffeeImg from '../assets/images/food_iced_coffee_1797833355801.jpg';
import ramenNoodlesImg from '../assets/images/food_ramen_noodles_1797833355455.jpg';
import streetSnacksImg from '../assets/images/food_street_snacks_1797833353773.jpg';
import smashBurgerImg from '../assets/images/hero_smash_burger_1797833354828.jpg';

/**
 * Bundled image assets imported via ES modules so Vite hashes and resolves
 * paths reliably on any host (GitHub Pages subpath, Vercel, Netlify, or local).
 */
export const ASSETS = {
  burger: smashBurgerImg,
  ramen: ramenNoodlesImg,
  coffee: icedCoffeeImg,
  snacks: streetSnacksImg,
  croffle: dessertCroffleImg,
  friends: aboutFriendsImg,
  logo: `${import.meta.env.BASE_URL}assets/aistudio/ICON_VYBITE_222c6f79.jpeg`,
} as const;
