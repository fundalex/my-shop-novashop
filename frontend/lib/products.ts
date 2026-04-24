export const API_BASE_URL = "http://localhost:4000/api";

const productEmoji = ["🎧", "⌚", "☕", "🛏️", "💡", "🎒", "📱", "🖥️", "🎮", "🧴"];

export const getProductEmoji = (id: number) => {
  return productEmoji[id % productEmoji.length];
};
