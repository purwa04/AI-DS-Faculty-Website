<<<<<<< HEAD
/* ===== FLOATING PARTICLES ===== */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  particles = [];

  const count = Math.min(
    90,
    Math.floor(window.innerWidth / 15)
  );

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - .5) * .5,
      speedY: (Math.random() - .5) * .5
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    const dx = mouse.x - p.x;
    const dy = mouse.y - p.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 110 && distance > 0) {
      p.x -= dx / distance * .4;
      p.y -= dy / distance * .4;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "#c084fc";
    ctx.fill();

    particles.slice(i + 1).forEach(other => {
      const x = p.x - other.x;
      const y = p.y - other.y;
      const d = Math.sqrt(x*x + y*y);

      if (d < 110) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle =
          `rgba(180,120,255,${.18 * (1-d/110)})`;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  const glow = document.querySelector(".cursor-glow");
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ===== 3D CARD MOVEMENT ===== */

if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y / rect.height) - .5) * -10;
      const rotateY = ((x / rect.width) - .5) * 10;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg)
         rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0)";
    });
  });
=======
/* ===== FLOATING PARTICLES ===== */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  particles = [];

  const count = Math.min(
    90,
    Math.floor(window.innerWidth / 15)
  );

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - .5) * .5,
      speedY: (Math.random() - .5) * .5
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    const dx = mouse.x - p.x;
    const dy = mouse.y - p.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 110 && distance > 0) {
      p.x -= dx / distance * .4;
      p.y -= dy / distance * .4;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "#c084fc";
    ctx.fill();

    particles.slice(i + 1).forEach(other => {
      const x = p.x - other.x;
      const y = p.y - other.y;
      const d = Math.sqrt(x*x + y*y);

      if (d < 110) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle =
          `rgba(180,120,255,${.18 * (1-d/110)})`;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  const glow = document.querySelector(".cursor-glow");
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ===== 3D CARD MOVEMENT ===== */

if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y / rect.height) - .5) * -10;
      const rotateY = ((x / rect.width) - .5) * 10;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg)
         rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0)";
    });
  });
>>>>>>> 6d684c8d3ddc9a3de9502e4ec8ec6bf9f37e5cf7
}