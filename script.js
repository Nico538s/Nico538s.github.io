/* ============================
   TERMINAL PORTFOLIO — JS
   ============================ */

// ========== BOOT SEQUENCE ==========
const bootMessages = [
  { text: "BIOS POST... ", delay: 100 },
  { text: "[  OK  ]\n", delay: 200, class: "boot-ok" },
  { text: "Detecting CPU: Intel Core i7-13700K @ 5.4GHz\n", delay: 150 },
  { text: "Memory test: 32768 MB ", delay: 200 },
  { text: "[  OK  ]\n", delay: 100, class: "boot-ok" },
  { text: "Loading kernel... ", delay: 300 },
  { text: "[  OK  ]\n", delay: 150, class: "boot-ok" },
  { text: "\n", delay: 50 },
  { text: "[    0.000000] sergio-os v4.2.0 (SysAdmin Build)\n", delay: 100, class: "boot-info" },
  { text: "[    0.012345] Command line: BOOT_IMAGE=/vmlinuz root=/dev/portfolio\n", delay: 80 },
  { text: "[    0.045678] Initializing skills module... ", delay: 200 },
  { text: "[  OK  ]\n", delay: 100, class: "boot-ok" },
  { text: "[    0.089012] Loading Azure drivers... ", delay: 250 },
  { text: "[  OK  ]\n", delay: 100, class: "boot-ok" },
  { text: "[    0.123456] Mounting /dev/experience... ", delay: 200 },
  { text: "[  OK  ]\n", delay: 100, class: "boot-ok" },
  { text: "[    0.167890] Starting Terraform provider... ", delay: 200 },
  { text: "[  OK  ]\n", delay: 100, class: "boot-ok" },
  { text: "[    0.201234] Grafana dashboard loaded\n", delay: 100, class: "boot-info" },
  { text: "[    0.234567] Prometheus metrics: online\n", delay: 100, class: "boot-info" },
  { text: "[    0.267890] Network stack initialized (CCNA mode)\n", delay: 100 },
  { text: "[    0.301234] Security modules: ", delay: 150 },
  { text: "ACTIVE\n", delay: 100, class: "boot-ok" },
  { text: "[    0.334567] Docker containers: ready\n", delay: 100, class: "boot-info" },
  { text: "\n", delay: 50 },
  { text: "Starting portfolio services...\n", delay: 200, class: "boot-warn" },
  { text: "  → Loading profile data... ", delay: 300 },
  { text: "done\n", delay: 100, class: "boot-ok" },
  { text: "  → Rendering terminal UI... ", delay: 300 },
  { text: "done\n", delay: 100, class: "boot-ok" },
  { text: "  → Establishing connections... ", delay: 250 },
  { text: "done\n", delay: 100, class: "boot-ok" },
  { text: "\n", delay: 100 },
  { text: "Welcome to sergio-os! Type 'help' for available commands.\n\n", delay: 200, class: "boot-warn" },
];

async function runBoot() {
  const bootText = document.getElementById("boot-text");
  const bootScreen = document.getElementById("boot-screen");
  const terminal = document.getElementById("terminal-container");

  for (const msg of bootMessages) {
    await sleep(msg.delay);
    const span = document.createElement("span");
    span.textContent = msg.text;
    if (msg.class) span.className = msg.class;
    bootText.appendChild(span);
    bootText.scrollTop = bootText.scrollHeight;
  }

  await sleep(600);
  bootScreen.classList.add("fade-out");
  await sleep(800);
  bootScreen.style.display = "none";
  terminal.classList.remove("hidden");

  // Small delay then show
  requestAnimationFrame(() => {
    terminal.classList.add("visible");
    animateSkillBars();
    updateUptime();
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ========== TAB NAVIGATION ==========
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active from all tabs
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // Show corresponding section
    const section = tab.dataset.section;
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    const target = document.getElementById(`section-${section}`);
    if (target) {
      target.classList.add("active");
      // Re-animate skill bars if skills tab
      if (section === "skills") {
        animateSkillBars();
      }
    }
  });
});

// ========== INTERACTIVE TERMINAL ==========
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

const commands = {
  help: () => {
    return `
<span class="highlight">Available commands:</span>

  <span style="color: var(--green)">about</span>        — View my profile summary
  <span style="color: var(--green)">experience</span>   — Show work experience
  <span style="color: var(--green)">education</span>    — Show education history
  <span style="color: var(--green)">skills</span>       — List technical skills
  <span style="color: var(--green)">certs</span>        — Show certifications
  <span style="color: var(--green)">contact</span>      — Get contact information
  <span style="color: var(--green)">whoami</span>       — Who am I?
  <span style="color: var(--green)">date</span>         — Show current date
  <span style="color: var(--green)">uname</span>        — System information
  <span style="color: var(--green)">clear</span>        — Clear terminal
  <span style="color: var(--green)">matrix</span>       — Toggle matrix rain
  <span style="color: var(--green)">linkedin</span>     — Open LinkedIn profile
  <span style="color: var(--green)">email</span>        — Send me an email
  <span style="color: var(--green)">sudo</span>         — Try to get root 😄
  <span style="color: var(--green)">exit</span>         — Close terminal`;
  },
  whoami: () => "sergio — SysAdmin & Cloud Engineer @ Murcia, Spain",
  date: () => new Date().toLocaleString("es-ES", { dateStyle: "full", timeStyle: "long" }),
  uname: () => "sergio-os 4.2.0 x86_64 GNU/Linux — Portfolio Edition",
  clear: () => "__CLEAR__",
  linkedin: () => {
    window.open("https://www.linkedin.com/in/sergio-nicol%C3%A1s-bravo-35593b327/", "_blank");
    return '<span style="color: var(--blue)">Opening LinkedIn profile...</span>';
  },
  email: () => {
    window.open("mailto:sergionicobravo@gmail.com", "_blank");
    return '<span style="color: var(--blue)">Opening email client...</span>';
  },
  sudo: () => '<span style="color: var(--red)">[sudo] password for sergio: ********\nAccess denied. Nice try! 😄</span>',
  exit: () => {
    document.body.style.transition = "opacity 1s";
    document.body.style.opacity = "0";
    setTimeout(() => {
      document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;color:#b8bb26;font-family:monospace;font-size:1.5rem;">Connection closed. 👋</div>';
      document.body.style.opacity = "1";
    }, 1000);
    return '<span style="color: var(--yellow)">Closing connection...</span>';
  },
  matrix: () => {
    toggleMatrix();
    return '<span style="color: var(--green)">Matrix rain toggled!</span>';
  },
  about: () => { switchTab("about"); return ""; },
  experience: () => { switchTab("experience"); return ""; },
  education: () => { switchTab("education"); return ""; },
  skills: () => { switchTab("skills"); return ""; },
  certs: () => { switchTab("certs"); return ""; },
  contact: () => { switchTab("contact"); return ""; },
};

function switchTab(name) {
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.remove("active");
    if (t.dataset.section === name) t.classList.add("active");
  });
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(`section-${name}`);
  if (target) target.classList.add("active");
  if (name === "skills") animateSkillBars();
}

terminalInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const input = terminalInput.value.trim().toLowerCase();
    terminalInput.value = "";

    if (!input) return;

    // Create output line
    const cmdLine = document.createElement("div");
    cmdLine.classList.add("command-line");
    cmdLine.style.marginTop = "1rem";
    cmdLine.innerHTML = `<span class="prompt">sergio@portfolio:~$</span> <span class="cmd-text">${escapeHtml(input)}</span>`;

    const outputDiv = document.createElement("div");
    outputDiv.style.marginLeft = "1rem";
    outputDiv.style.marginBottom = "0.5rem";

    if (commands[input]) {
      const result = commands[input]();
      if (result === "__CLEAR__") {
        // Keep only ascii header, neofetch and sections
        const dynamicOutputs = document.querySelectorAll(".terminal-output > .command-line:not(.section .command-line), .terminal-output > div:not(.system-info):not(.section):not(.ascii-art)");
        dynamicOutputs.forEach(el => el.remove());
        return;
      }
      if (result) {
        outputDiv.innerHTML = `<pre style="white-space:pre-wrap;color:var(--fg-main);font-size:0.85rem;">${result}</pre>`;
      }
    } else {
      outputDiv.innerHTML = `<span style="color:var(--red)">bash: ${escapeHtml(input)}: command not found. Type 'help' for available commands.</span>`;
    }

    // Insert before the input line
    const inputLine = document.querySelector(".terminal-input-line");
    inputLine.parentNode.insertBefore(cmdLine, inputLine);
    if (outputDiv.innerHTML) {
      inputLine.parentNode.insertBefore(outputDiv, inputLine);
    }

    // Scroll to bottom
    const terminalBody = document.getElementById("terminal-body");
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }
});

// Focus input on click anywhere in terminal
document.querySelector(".terminal-body").addEventListener("click", () => {
  terminalInput.focus();
});

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ========== SKILL BARS ANIMATION ==========
function animateSkillBars() {
  document.querySelectorAll(".skill-fill").forEach(bar => {
    bar.style.width = "0%";
    setTimeout(() => {
      bar.style.width = bar.dataset.level + "%";
    }, 200);
  });
}

// ========== UPTIME ==========
const startTime = Date.now();

function updateUptime() {
  const elapsed = Date.now() - startTime;
  const seconds = Math.floor(elapsed / 1000) % 60;
  const minutes = Math.floor(elapsed / 60000) % 60;
  const hours = Math.floor(elapsed / 3600000);

  const uptimeEl = document.getElementById("uptime");
  if (uptimeEl) {
    uptimeEl.textContent = `${hours}h ${minutes}m ${seconds}s`;
  }
  requestAnimationFrame(updateUptime);
}

// ========== MATRIX RAIN ==========
let matrixActive = true;
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const matrixChars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01";
const fontSize = 14;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  if (!matrixActive) {
    requestAnimationFrame(drawMatrix);
    return;
  }

  ctx.fillStyle = "rgba(29, 32, 33, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#b8bb26";
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }

  requestAnimationFrame(drawMatrix);
}

function toggleMatrix() {
  matrixActive = !matrixActive;
  canvas.style.opacity = matrixActive ? "0.06" : "0";
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener("keydown", (e) => {
  // Ctrl+L to clear
  if (e.ctrlKey && e.key === "l") {
    e.preventDefault();
    commands.clear();
  }

  // Number keys 1-6 to switch tabs
  if (!e.ctrlKey && !e.altKey && !e.metaKey) {
    const sections = ["about", "experience", "education", "skills", "certs", "contact"];
    const num = parseInt(e.key);
    if (num >= 1 && num <= 6 && document.activeElement !== terminalInput) {
      switchTab(sections[num - 1]);
    }
  }
});

// ========== INIT ==========
document.addEventListener("DOMContentLoaded", () => {
  drawMatrix();
  runBoot();
});
