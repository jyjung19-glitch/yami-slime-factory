const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const slimeTypes = [
  { name: "초록", emoji: "🟢", power: 1 },
  { name: "딸기", emoji: "🍓", power: 3 },
  { name: "초콜릿", emoji: "🍫", power: 10 }
];

let slimes = [0, 0, 0];

const makeBtn = { x: 40, y: 120, w: 260, h: 60 };
const mergeBtn = { x: 40, y: 200, w: 260, h: 60 };

function drawButton(btn, text) {
  ctx.fillStyle = "#6c5ce7";
  ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
  ctx.fillStyle = "#fff";
  ctx.font = "20px Arial";
  ctx.fillText(text, btn.x + 15, btn.y + 38);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#2d3436";
  ctx.font = "28px Arial";
  ctx.fillText("🏭 야미 슬라임 팩토리", 40, 50);

  slimeTypes.forEach((s, i) => {
    ctx.fillText(
      `${s.emoji} ${s.name} 슬라임 : ${Math.floor(slimes[i])}`,
      40,
      90 + i * 30
    );
  });

  drawButton(makeBtn, "초록 슬라임 만들기");
  drawButton(mergeBtn, "슬라임 합성");
}

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (x > makeBtn.x && x < makeBtn.x + makeBtn.w &&
      y > makeBtn.y && y < makeBtn.y + makeBtn.h) {
    slimes[0]++;
  }

  if (x > mergeBtn.x && x < mergeBtn.x + mergeBtn.w &&
      y > mergeBtn.y && y < mergeBtn.y + mergeBtn.h) {
    for (let i = 0; i < slimes.length - 1; i++) {
      if (slimes[i] >= 2) {
        slimes[i] -= 2;
        slimes[i + 1]++;
        break;
      }
    }
  }
});

setInterval(() => {
  slimeTypes.forEach((s, i) => {
    slimes[i] += slimes[i] * s.power * 0.01;
  });
}, 1000);

function loop() {
  draw();
  requestAnimationFrame(loop);
}
loop();
