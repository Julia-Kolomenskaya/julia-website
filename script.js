const facts = [
  "Пропустила первый урок — но догоняю на полной скорости 🚀",
  "Мой секретный суперсила — не сдаваться, если что-то не с первого раза 💪",
  "Люблю, когда код наконец заработал — это лучшее чувство ✨",
  "Мечтаю за 6 недель сделать продукт, которым реально хочется делиться 🎯",
  "Кофе помогает думать. Чай — тоже. Главное — не останавливаться ☕"
];

let currentFact = 0;

document.getElementById("btn").addEventListener("click", function () {
  document.getElementById("secret").textContent = facts[currentFact];
  currentFact = currentFact + 1;
  if (currentFact >= facts.length) {
    currentFact = 0;
  }
});
