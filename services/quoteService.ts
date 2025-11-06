
import { Quote } from '../types';

const quotes: Quote[] = [
  { id: 'q1', text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { id: 'q2', text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { id: 'q3', text: "Strive for progress, not perfection.", author: "Unknown" },
  { id: 'q4', text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { id: 'q5', text: "Your limitation is only your imagination.", author: "Unknown" },
  { id: 'q6', text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { id: 'q7', text: "Dream bigger. Do bigger.", author: "Unknown" },
  { id: 'q8', text: "Don't stop until you're proud.", author: "Unknown" },
  { id: 'q9', text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt"},
  { id: 'q10', text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius"},
];

export const getDailyQuote = (): Quote => {
  const today = new Date().toDateString(); // Get a daily seed
  // Simple pseudo-random based on day to ensure same quote for the day
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    const char = today.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  const randomIndex = Math.abs(hash) % quotes.length;
  return quotes[randomIndex];
};
