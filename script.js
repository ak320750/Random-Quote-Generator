const quotes = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Don't watch the clock; do what it does. Keep going.",
  "The future depends on what you do today.",
  "Dream big and dare to fail.",
  "Push yourself, because no one else is going to do it for you.",
  "It always seems impossible until it’s done."
];

const quoteElement = document.getElementById("quote");
const button = document.getElementById("newQuote");

button.addEventListener("click", function() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteElement.textContent = quotes[randomIndex];
});
