const courses = [
  {
    title: "Dasar HTML & Struktur",
    level: "pemula",
    label: "Pemula",
    desc: "Memahami elemen halaman, heading, paragraf, tautan, dan struktur dokumen yang rapi.",
    action: "Buat file index.html dan tampilkan judul serta paragraf perkenalan kamu."
  },
  {
    title: "Styling & Tata Letak CSS",
    level: "pemula",
    label: "Pemula",
    desc: "Mengatur warna, tipografi, Flexbox, dan Grid agar tampilan nyaman di HP maupun desktop.",
    action: "Ubah warna latar dan atur jarak antar elemen menggunakan padding dan margin."
  },
  {
    title: "Logika & Interaksi JavaScript",
    level: "menengah",
    label: "Menengah",
    desc: "Menggunakan variabel, fungsi, kondisi, dan manipulasi DOM untuk merespons aksi pengguna.",
    action: "Buat tombol yang mengubah teks di halaman saat diklik."
  },
  {
    title: "Menyimpan Data di Browser",
    level: "menengah",
    label: "Menengah",
    desc: "Memanfaatkan localStorage agar preferensi dan progres belajar tidak hilang saat halaman dimuat ulang.",
    action: "Simpan status checklist ke localStorage dan baca kembali saat halaman dibuka."
  }
];

const checklistData = [
  { id: "c1", text: "Memahami fungsi HTML sebagai kerangka konten" },
  { id: "c2", text: "Mencoba mengubah warna dan ukuran teks dengan CSS" },
  { id: "c3", text: "Menjalankan kode percobaan di Playground" },
  { id: "c4", text: "Menulis fungsi sederhana di JavaScript" },
  { id: "c5", text: "Menyelesaikan kuis pemahaman dasar" }
];

const quizData = [
  {
    q: "Tag HTML mana yang paling tepat untuk membuat judul utama halaman?",
    options: ["<p>", "<h1>", "<footer>", "<span />"],
    answer: 1,
    explain: "<h1> digunakan untuk judul utama agar hierarki isi halaman jelas."
  },
  {
    q: "Properti CSS apa yang digunakan untuk mengatur jarak di dalam kotak elemen?",
    options: ["padding", "color", "font-family", "z-index"],
    answer: 0,
    explain: "padding memberi ruang di bagian dalam batas (border) sebuah elemen."
  },
  {
    q: "Apa kegunaan utama JavaScript pada halaman web?",
    options: [
      "Menyimpan database server",
      "Menambah interaksi dan logika dinamis",
      "Mengganti sistem operasi",
      "Mencetak dokumen fisik"
    ],
    answer: 1,
    explain: "JavaScript membuat halaman merespons klik, input, dan perubahan data secara dinamis."
  }
];

const starterCode = `<style>
  body {
    font-family: system-ui, sans-serif;
    padding: 24px;
    background: #f8fafc;
    color: #0f172a;
  }
  .kartu {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    padding: 20px;
    max-width: 360px;
  }
  button {
    margin-top: 12px;
    padding: 8px 14px;
    border: none;
    border-radius: 8px;
    background: #0284c7;
    color: #fff;
    font-weight: 600;
    cursor: pointer;
  }
</style>

<div class="kartu">
  <h2 id="judul">Halo, Pembelajar!</h2>
  <p>Coba edit teks ini atau klik tombol di bawah.</p>
  <button onclick="document.getElementById('judul').textContent = 'Keren! Kamu berhasil!'">
    Klik Saya
  </button>
</div>`;

// --- Tema & Ukuran Huruf ---
const themeBtn = document.getElementById("themeBtn");
const fontSizeBtn = document.getElementById("fontSizeBtn");
const fontScales = [1, 1.1, 1.2];
let scaleIndex = 0;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("bc_theme", theme);
}

const savedTheme = localStorage.getItem("bc_theme") || "dark";
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

fontSizeBtn.addEventListener("click", () => {
  scaleIndex = (scaleIndex + 1) % fontScales.length;
  document.documentElement.style.setProperty("--font-scale", String(fontScales[scaleIndex]));
});

// --- Menu Mobile ---
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// --- Katalog Materi & Modal ---
const courseGrid = document.getElementById("courseGrid");
const chips = document.querySelectorAll(".chip");
const modal = document.getElementById("courseModal");
const modalLevel = document.getElementById("modalLevel");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalAction = document.getElementById("modalAction");

function renderCourses(level = "all") {
  const list = level === "all" ? courses : courses.filter((c) => c.level === level);
  courseGrid.innerHTML = "";

  list.forEach((course) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "course-card";
    btn.innerHTML = `
      <span class="course-level">${course.label}</span>
      <h3>${course.title}</h3>
      <p>${course.desc}</p>
    `;
    btn.addEventListener("click", () => {
      modalLevel.textContent = course.label;
      modalTitle.textContent = course.title;
      modalSummary.textContent = course.desc;
      modalAction.textContent = course.action;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
    courseGrid.appendChild(btn);
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderCourses(chip.dataset.level);
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

renderCourses();

// --- Code Playground ---
const codeInput = document.getElementById("codeInput");
const codeOutput = document.getElementById("codeOutput");
const runCodeBtn = document.getElementById("runCodeBtn");
const resetCodeBtn = document.getElementById("resetCodeBtn");

function runPlayground() {
  codeOutput.srcdoc = codeInput.value;
}

codeInput.value = starterCode;
runPlayground();

runCodeBtn.addEventListener("click", runPlayground);
resetCodeBtn.addEventListener("click", () => {
  codeInput.value = starterCode;
  runPlayground();
});

// --- Checklist Progres ---
const checklistEl = document.getElementById("checklistEl");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
let checkedIds = JSON.parse(localStorage.getItem("bc_checklist") || "[]");

function updateProgress() {
  const total = checklistData.length;
  const done = checkedIds.length;
  const pct = Math.round((done / total) * 100);
  progressFill.style.width = `${pct}%`;
  progressLabel.textContent = `${done} / ${total} selesai (${pct}%)`;
  localStorage.setItem("bc_checklist", JSON.stringify(checkedIds));
}

function renderChecklist() {
  checklistEl.innerHTML = "";
  checklistData.forEach((item) => {
    const isChecked = checkedIds.includes(item.id);
    const li = document.createElement("li");
    li.className = `checklist-item ${isChecked ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = item.id;
    checkbox.checked = isChecked;

    const label = document.createElement("label");
    label.htmlFor = item.id;
    label.textContent = item.text;

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        if (!checkedIds.includes(item.id)) checkedIds.push(item.id);
        li.classList.add("done");
      } else {
        checkedIds = checkedIds.filter((id) => id !== item.id);
        li.classList.remove("done");
      }
      updateProgress();
    });

    li.append(checkbox, label);
    checklistEl.appendChild(li);
  });
  updateProgress();
}

renderChecklist();

// --- Kuis Singkat ---
let currentQ = 0;
let score = 0;
const quizCounter = document.getElementById("quizCounter");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuizBtn = document.getElementById("nextQuizBtn");

function renderQuestion() {
  const item = quizData[currentQ];
  quizCounter.textContent = `Soal ${currentQ + 1} dari ${quizData.length}`;
  quizQuestion.textContent = item.q;
  quizFeedback.textContent = "";
  nextQuizBtn.disabled = true;
  nextQuizBtn.textContent = currentQ === quizData.length - 1 ? "Lihat Skor" : "Soal Berikutnya";
  quizOptions.innerHTML = "";

  item.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const allBtns = quizOptions.querySelectorAll(".option-btn");
      allBtns.forEach((b) => (b.disabled = true));

      if (idx === item.answer) {
        btn.classList.add("correct");
        score += 1;
        quizFeedback.textContent = `Benar! ${item.explain}`;
      } else {
        btn.classList.add("wrong");
        allBtns[item.answer].classList.add("correct");
        quizFeedback.textContent = `Belum tepat. ${item.explain}`;
      }
      nextQuizBtn.disabled = false;
    });
    quizOptions.appendChild(btn);
  });
}

nextQuizBtn.addEventListener("click", () => {
  if (currentQ < quizData.length - 1) {
    currentQ += 1;
    renderQuestion();
  } else {
    quizCounter.textContent = "Kuis Selesai";
    quizQuestion.textContent = `Skor kamu: ${score} dari ${quizData.length}`;
    quizOptions.innerHTML = "";
    quizFeedback.textContent =
      score === quizData.length
        ? "Luar biasa! Pemahaman dasar kamu sudah sangat solid."
        : "Bagus! Kamu bisa mengulang lagi kapan saja untuk memantapkan materi.";
    nextQuizBtn.disabled = false;
    nextQuizBtn.textContent = "Ulangi Kuis";
    nextQuizBtn.onclick = () => {
      currentQ = 0;
      score = 0;
      nextQuizBtn.onclick = null;
      renderQuestion();
    };
  }
});

renderQuestion();