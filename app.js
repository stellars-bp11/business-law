(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toastEl = $("#toast");
  let toastTimer;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  function saveLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { toast("Penyimpanan lokal tidak tersedia di browser ini."); return false; }
  }
  function readLocal(key, fallback = null) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (error) { return fallback; }
  }

  // Simple hash navigation keeps the project deployable on GitHub Pages without a framework.
  const pages = $$("[data-page]");
  function showPage(id) {
    const pageId = pages.some(page => page.dataset.page === id) ? id : "home";
    pages.forEach(page => page.classList.toggle("active", page.dataset.page === pageId));
    $$(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + pageId));
    $("#navLinks").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (pageId !== "learn") {
      $("#lessonDetail").hidden = true;
      $(".lesson-grid").hidden = false;
    }
  }
  window.addEventListener("hashchange", () => showPage(location.hash.replace("#", "") || "home"));
  showPage(location.hash.replace("#", "") || "home");
  $("#menuToggle").addEventListener("click", () => {
    const nav = $("#navLinks");
    nav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(nav.classList.contains("open")));
  });

  // Learning cards: concise, source-aligned explanations.
  const lessons = {
    why: {
      eyebrow: "01 · INTRODUCTION", title: "Why insurance matters",
      intro: "Asuransi bukan berarti mengharapkan hal buruk terjadi. Asuransi merupakan salah satu cara mempersiapkan diri ketika risiko yang tidak diharapkan menimbulkan kerugian finansial.",
      visual: ["🛵 Kecelakaan kendaraan", "🏥 Risiko kesehatan keluarga", "💰 Kesiapan finansial"],
      points: ["Risiko dapat terjadi ketika seseorang mulai bekerja dan memiliki penghasilan sendiri.", "Gangguan kesehatan pada anggota keluarga yang menjadi sumber penghasilan juga dapat memengaruhi kondisi keuangan.", "Memahami asuransi membantu kita mempertimbangkan perlindungan dan kewajiban secara lebih bijak."]
    },
    basics: {
      eyebrow: "02 · FUNDAMENTALS", title: "Insurance fundamentals",
      intro: "Berdasarkan Pasal 246 Kitab Undang-Undang Hukum Dagang (KUHD), asuransi merupakan perjanjian pertanggungan dengan pembayaran premi dan penggantian sesuai risiko yang diperjanjikan.",
      visual: ["🏢 Penanggung", "👤 Tertanggung", "💳 Premi", "📄 Polis", "📬 Klaim"],
      points: ["Penanggung adalah perusahaan asuransi yang memberikan perlindungan sesuai polis.", "Tertanggung atau pemegang polis adalah pihak yang membeli asuransi dan memiliki kepentingan yang sah.", "Premi merupakan pembayaran untuk perlindungan risiko yang disepakati.", "Polis adalah dokumen perjanjian yang memuat syarat, manfaat, hak, dan kewajiban.", "Klaim adalah permintaan manfaat atau ganti rugi sesuai ketentuan polis."]
    },
    rights: {
      eyebrow: "03 · POLICYHOLDER", title: "Rights & obligations",
      intro: "Pemegang polis memiliki hak yang harus dihormati sekaligus kewajiban yang perlu dipenuhi. Keduanya penting untuk dipahami sebelum menyetujui perjanjian asuransi.",
      visual: ["✓ Mendapat informasi yang jelas", "✓ Mendapat dokumen polis", "✓ Mengajukan klaim sesuai polis", "↗ Membayar premi", "↗ Memberi informasi dengan benar"],
      points: ["Hak: memperoleh informasi yang benar, jelas, dan tidak menyesatkan; menerima dokumen polis; memperoleh manfaat sesuai perjanjian; mengajukan klaim dan pengaduan.", "Kewajiban: membayar premi sesuai ketentuan, memberikan informasi secara jujur dan lengkap, membaca dan memahami polis, serta memenuhi persyaratan administrasi klaim."]
    },
    principles: {
      eyebrow: "04 · INSURANCE PRINCIPLES", title: "Principles of insurance",
      intro: "Prinsip asuransi membantu menjelaskan hubungan para pihak, kepentingan yang dilindungi, dan bagaimana kerugian dinilai berdasarkan ketentuan perjanjian.",
      visual: ["🤝 Utmost good faith", "🏠 Insurable interest", "⚖️ Indemnity", "🔁 Subrogation", "🧩 Contribution", "🎯 Proximate cause"],
      points: ["Utmost good faith: para pihak memberikan informasi yang benar, lengkap, dan tidak menyesatkan.", "Insurable interest: terdapat kepentingan yang sah atas objek yang diasuransikan.", "Indemnity: ganti rugi diberikan sesuai prinsip dan ketentuan polis.", "Subrogation: hak penanggung untuk memperoleh hak tertanggung terhadap pihak ketiga setelah pembayaran ganti rugi, sesuai ketentuan yang berlaku.", "Contribution: pembagian tanggung jawab antarpenanggung ketika risiko yang sama ditanggung lebih dari satu polis.", "Proximate cause: menilai penyebab utama kerugian untuk menentukan apakah risiko dijamin polis."]
    },
    smart: {
      eyebrow: "05 · SMART METHOD", title: "Choose insurance wisely",
      intro: "Gunakan metode SMART sebagai pengingat sebelum memilih produk dan menyetujui perjanjian asuransi.",
      visual: ["S · Search the company", "M · Make sure you understand", "A · Answer honestly", "R · Review the policy", "T · Think before signing"],
      points: ["Search the company: periksa perusahaan melalui sumber resmi Otoritas Jasa Keuangan (OJK).", "Make sure you understand: pahami manfaat, premi, pengecualian, biaya, masa tunggu, dan syarat klaim.", "Answer honestly: isi formulir secara jujur, benar, dan lengkap.", "Review the policy: baca polis dan cocokkan dengan informasi yang disampaikan saat penawaran.", "Think before signing: sesuaikan produk dengan kebutuhan dan kemampuan finansial."]
    },
    claims: {
      eyebrow: "06 · CLAIMS", title: "When claims get rejected",
      intro: "Penolakan klaim tidak otomatis berarti penipuan. Periksa alasan penolakan dan hubungkan dengan fakta serta ketentuan polis sebelum mengambil kesimpulan.",
      visual: ["📝 Informasi tidak akurat", "⏰ Premi terlambat", "📄 Dokumen tidak lengkap", "🚫 Pengecualian polis", "⌛ Masa tunggu"],
      points: ["Minta alasan penolakan secara tertulis.", "Periksa kembali manfaat, pengecualian, masa tunggu, tenggat pelaporan, dan pembayaran premi.", "Siapkan bukti serta dokumen pendukung.", "Ajukan pengaduan kepada perusahaan asuransi melalui kanal resminya.", "Jika belum selesai, gunakan kanal pengaduan OJK sesuai prosedur yang berlaku."]
    }
  };
  $$(".lesson-card").forEach(card => card.addEventListener("click", () => {
    const lesson = lessons[card.dataset.lesson];
    if (!lesson) return;
    $("#lessonContent").innerHTML = `
      <div class="eyebrow">${lesson.eyebrow}</div>
      <h2>${lesson.title}</h2>
      <p>${lesson.intro}</p>
      <div class="detail-visual">${lesson.visual.map(item => `<span>${item}</span>`).join("")}</div>
      <h3>Yang perlu kamu ingat</h3>
      <ul>${lesson.points.map(item => `<li>${item}</li>`).join("")}</ul>
      <div class="notice-box"><b>Belajar bersama Triggy</b><p>Materi ini merupakan ringkasan edukasi dari proposal Kelompok 3. Baca dokumen dan dasar hukum terkait sebelum mengambil keputusan.</p></div>`;
    $(".lesson-grid").hidden = true;
    $("#lessonDetail").hidden = false;
    $("#lessonDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  $("#closeLesson").addEventListener("click", () => {
    $("#lessonDetail").hidden = true;
    $(".lesson-grid").hidden = false;
    $(".lesson-grid").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Three-color policy game. Example clauses are paraphrased learning statements, not a real policy.
  const questions = [
    { text: "Pemegang polis berhak memperoleh informasi yang benar, jelas, dan tidak menyesatkan mengenai produk asuransi.", answer: "hak", why: "Pernyataan ini menunjukkan hak pemegang polis untuk menerima informasi yang benar dan jelas." },
    { text: "Pemegang polis wajib membayar premi sesuai ketentuan dalam perjanjian.", answer: "kewajiban", why: "Pembayaran premi sesuai ketentuan merupakan kewajiban pemegang polis." },
    { text: "Kondisi tertentu tidak dijamin karena termasuk pengecualian yang tertulis dalam polis.", answer: "pengecualian", why: "Pengecualian menjelaskan risiko atau kondisi yang tidak termasuk perlindungan." },
    { text: "Pemegang polis berhak memperoleh dokumen polis sebagai bukti perjanjian.", answer: "hak", why: "Menerima dokumen polis merupakan salah satu hak pemegang polis." },
    { text: "Calon tertanggung wajib menyampaikan informasi yang benar dan lengkap saat mengajukan asuransi.", answer: "kewajiban", why: "Memberikan informasi yang benar dan lengkap merupakan kewajiban penting dalam perjanjian asuransi." },
    { text: "Manfaat tertentu baru dapat digunakan setelah masa tunggu yang ditentukan dalam polis berakhir.", answer: "pengecualian", why: "Masa tunggu merupakan batasan waktu yang perlu diperhatikan dalam ketentuan perlindungan." }
  ];
  let currentQuestion = 0, score = 0, answered = false;
  function renderQuestion() {
    const q = questions[currentQuestion];
    $("#questionCounter").textContent = `QUESTION ${String(currentQuestion + 1).padStart(2,"0")} / ${String(questions.length).padStart(2,"0")}`;
    $("#gameProgress").style.width = `${(currentQuestion / questions.length) * 100}%`;
    $("#clauseNumber").textContent = `${String(currentQuestion + 1).padStart(2,"0")}.`;
    $("#clauseText").textContent = q.text;
    $("#gameFeedback").hidden = true;
    $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent = currentQuestion === questions.length - 1 ? "Lihat hasil →" : "Selanjutnya →";
    $$(".color-choice").forEach(button => { button.disabled = false; button.classList.remove("selected"); });
    answered = false;
  }
  $$(".color-choice").forEach(button => button.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    const chosen = button.dataset.choice;
    const q = questions[currentQuestion];
    const correct = chosen === q.answer;
    if (correct) score++;
    $$(".color-choice").forEach(item => { item.disabled = true; if (item === button) item.classList.add("selected"); });
    const feedback = $("#gameFeedback");
    feedback.className = "feedback-box " + (correct ? "correct" : "wrong");
    feedback.innerHTML = `<b>${correct ? "Tepat! 🎉" : "Belum tepat, yuk pelajari lagi."}</b><br>${q.why}`;
    feedback.hidden = false;
    $("#gameProgress").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    $("#nextQuestion").disabled = false;
  }));
  $("#nextQuestion").addEventListener("click", () => {
    if (!answered) return;
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      $("#questionCounter").textContent = "CHALLENGE COMPLETED";
      $("#clauseNumber").textContent = "✓";
      $("#clauseText").textContent = `Kamu menjawab benar ${score} dari ${questions.length} pernyataan!`;
      $("#gameFeedback").className = "feedback-box correct";
      $("#gameFeedback").innerHTML = `<b>Good work, policy reader!</b><br>${score >= 5 ? "Pemahamanmu sudah semakin baik." : "Tidak apa-apa, baca lagi panduan tiga warna dan coba ulangi."} Skor: ${score}/${questions.length}.`;
      $("#gameFeedback").hidden = false;
      $("#gameProgress").style.width = "100%";
      $("#nextQuestion").disabled = true;
      $$(".color-choice").forEach(item => item.disabled = true);
    }
  });
  $("#restartGame").addEventListener("click", () => { currentQuestion = 0; score = 0; renderQuestion(); toast("Permainan dimulai ulang."); });
  renderQuestion();

  // Case room prototype: local-only notes and argument drafts. No real account or cloud sync yet.
  let activeTeam = null;
  const teamStorageKey = team => `insurewise-team-${team}`;
  function loadTeamData(team) {
    const data = readLocal(teamStorageKey(team), {});
    ["notes1","notes2","ev1","ev2","ev3","ev4","arg1","arg2","arg3","argEvidence","argWeakness"].forEach(id => {
      const el = $("#" + id);
      if (el) el.value = data[id] || "";
    });
  }
  function collectTeamData() {
    const data = {};
    ["notes1","notes2","ev1","ev2","ev3","ev4","arg1","arg2","arg3","argEvidence","argWeakness"].forEach(id => {
      const el = $("#" + id);
      if (el) data[id] = el.value;
    });
    return data;
  }
  $("#joinTeam").addEventListener("click", () => {
    const code = $("#accessCode").value.trim();
    const team = $("#teamSelect").value;
    if (code.length < 4) {
      $("#joinFeedback").textContent = "Masukkan kode akses minimal 4 karakter dari fasilitator.";
      return;
    }
    activeTeam = team;
    $("#workspaceTeam").innerHTML = `Team 0${team} <span>· Case File 003</span>`;
    $("#caseWorkspace").hidden = false;
    loadTeamData(team);
    $("#joinFeedback").textContent = "";
    $("#caseWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
    toast(`Berhasil masuk sebagai Team 0${team} (mode lokal).`);
  });
  $("#leaveTeam").addEventListener("click", () => {
    activeTeam = null;
    $("#caseWorkspace").hidden = true;
    toast("Kamu keluar dari ruang investigasi.");
  });
  $$(".case-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".case-tab").forEach(item => item.classList.toggle("active", item === tab));
    $$(".case-panel").forEach(panel => panel.classList.toggle("active", panel.id === "tab-" + tab.dataset.tab));
  }));
  $$(".save-note").forEach(button => button.addEventListener("click", () => {
    if (!activeTeam) return toast("Masuk ke kelompok terlebih dahulu.");
    const data = readLocal(teamStorageKey(activeTeam), {});
    data[button.dataset.note] = $("#" + button.dataset.note).value;
    saveLocal(teamStorageKey(activeTeam), data);
    toast("Catatan meja bukti tersimpan di perangkat ini.");
  }));
  $("#saveEvidence").addEventListener("click", () => {
    if (!activeTeam) return toast("Masuk ke kelompok terlebih dahulu.");
    saveLocal(teamStorageKey(activeTeam), collectTeamData());
    toast("Evidence collection tersimpan secara lokal.");
  });
  $("#saveArgument").addEventListener("click", () => {
    if (!activeTeam) return toast("Masuk ke kelompok terlebih dahulu.");
    const data = collectTeamData();
    const missing = ["arg1","arg2","arg3"].some(id => !data[id].trim());
    if (missing) {
      $("#argumentStatus").textContent = "Lengkapi tiga pertanyaan utama terlebih dahulu.";
      return;
    }
    saveLocal(teamStorageKey(activeTeam), data);
    $("#argumentStatus").textContent = "Draft argumen tersimpan di perangkat ini.";
    toast("Argumen Team 0" + activeTeam + " berhasil disimpan.");
  });
})();