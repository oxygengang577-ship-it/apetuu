const texts = [
  "Hai kamu 🌸",
  "Aku cuma mau bilang…",
  "Apapun pilihan kamu",
  "Aku kan selalu ada buat kamu",
  "Makasih yaa sayangg",
  "Udah bertahan sejauh ini 🤍",
  "Aku sayang bgt sama kamu ✨",
];

let index = 0;

const textEl = document.getElementById("text");
const btn = document.getElementById("btn");
const audio = document.getElementById("bg-music");

btn.addEventListener("click", () => {
  // mulai lagu di klik pertama
  if (audio.paused) {
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }

  // ganti teks
  index++;
  if (index < texts.length) {
    textEl.textContent = texts[index];
  } else {
    textEl.textContent = "love u sayangg 🌷";
    btn.style.display = "none";
  }
});
