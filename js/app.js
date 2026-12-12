const CURRENT_BATCH_STUDENTS = [
  {
    name: "P Keerthana",
    email: "keerthanaperumal3128@email.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Yazhini Senthil",
    email: "yazhinisenthil2009@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Sanju S",
    email: "sanjuakash825@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Sunmathi G",
    email: "sunmathigovindharaj@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Divya E",
    email: "divyae260608@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Suofia fathima I",
    email: "suofiafathima8@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Kaviya M",
    email: "Kaviyamurugan4545@gmail.com",
    mobile: "9876543210",
    college: "MKJC College"
  },
  {
    name: "M Sasikala",
    email: "sasimuru2000gmail..com",
    mobile: "9876543210",
    college: "MKJC College"
  },
  {
    name: "Sandhiya R",
    email: "sandhiyasandhiya13401@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Gayathiri N",
    email: "gayupaapu2040@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Mohan",
    email: "mohanl14082007@gmail.com",
    mobile: "9876543210",
    college: "Gov College -VAN"
  },
  {
    name: "Ramya",
    email: "jjavil875@gmail.com",
    mobile: "9876543210",
    college: "Gov College -Van"
  },
  {
    name: "Dinesh Kumar",
    email: "dineshumapathi2005@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Bavana",
    email: "bavanakalyan189@gmail.com",
    mobile: "9876543210",
    college: "Mahendra college of engineering"
  },
  {
    name: "Deepika",
    email: "deepika123@gmail.com",
    mobile: "9876543210",
    college: "Gov College -THR"
  },
  {
    name: "Sneha",
    email: "sneha123@gmail.com",
    mobile: "9876543210",
    college: "Medic College -Chennai"
  }
];

const PAGES = ["home", "about", "services", "contact"];
let currentPage = "home";
let isTransitioning = false;

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function updateNavActiveState(targetPage) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === targetPage);
  });
}

function navigateTo(targetPage, updateHash = true) {
  if (!PAGES.includes(targetPage) || targetPage === currentPage || isTransitioning) {
    return;
  }

  const fromEl = document.getElementById(`page-${currentPage}`);
  const toEl = document.getElementById(`page-${targetPage}`);
  if (!fromEl || !toEl) return;

  isTransitioning = true;
  updateNavActiveState(targetPage);

  if (updateHash) {
    history.replaceState(null, "", `#${targetPage}`);
  }

  fromEl.classList.add("is-leaving");

  window.setTimeout(() => {
    fromEl.classList.remove("is-active", "is-leaving");
    fromEl.hidden = true;

    toEl.hidden = false;
    toEl.classList.add("is-active");
    currentPage = targetPage;
    isTransitioning = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 170);
}

function renderStudentDetails(student) {
  const detailContainer = document.getElementById("student-detail");
  if (!detailContainer) return;

  detailContainer.innerHTML = `
    <div class="detail-content">
      <div class="detail-top">
        <span class="detail-badge-avatar">${escapeHtml(getInitials(student.name))}</span>
        <div>
          <h3 class="detail-student-name">${escapeHtml(student.name)}</h3>
          <span class="detail-role">Current Batch Student</span>
        </div>
      </div>

      <div class="detail-rows">
        <div class="detail-row">
          <span class="detail-label">Student Name</span>
          <span class="detail-value">${escapeHtml(student.name)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Email</span>
          <span class="detail-value">${escapeHtml(student.email)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Mobile Number</span>
          <span class="detail-value">${escapeHtml(student.mobile)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">College</span>
          <span class="detail-value">${escapeHtml(student.college)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderStudentList() {
  const listEl = document.getElementById("student-list");
  const countEl = document.getElementById("student-count");
  if (!listEl) return;

  if (countEl) {
    countEl.textContent = String(CURRENT_BATCH_STUDENTS.length);
  }

  listEl.innerHTML = "";
  CURRENT_BATCH_STUDENTS.forEach((student, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "student-btn";
    btn.setAttribute("role", "listitem");
    btn.dataset.index = String(index);
    btn.innerHTML = `
      <span class="student-avatar">${escapeHtml(getInitials(student.name))}</span>
      <span class="student-name-text">${escapeHtml(student.name)}</span>
    `;

    btn.addEventListener("click", () => {
      listEl.querySelectorAll(".student-btn").forEach((item) => {
        item.classList.remove("is-selected");
      });
      btn.classList.add("is-selected");
      renderStudentDetails(student);
    });

    listEl.appendChild(btn);
  });
}

function setupBatchControls() {
  const openBtn = document.getElementById("open-batch-btn");
  const closeBtn = document.getElementById("close-batch-btn");
  const batchPanel = document.getElementById("batch-panel");

  if (!openBtn || !closeBtn || !batchPanel) return;

  openBtn.addEventListener("click", () => {
    const isOpening = batchPanel.hidden;
    batchPanel.hidden = !isOpening;
    if (isOpening) {
      batchPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  closeBtn.addEventListener("click", () => {
    batchPanel.hidden = true;
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const contact = form.elements.contact.value.trim();
    const email = form.elements.email.value.trim();

    if (!name || !contact || !email) {
      feedback.textContent = "Please fill in your name, contact number, and email.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.classList.remove("is-error");
    feedback.textContent = `Thanks, ${name}! We received your inquiry for ${email}.`;
    form.reset();
  });
}

function initNavigation() {
  document.querySelectorAll("[data-nav]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const target = trigger.dataset.nav;
      if (!target) return;
      if (trigger.tagName === "A") {
        event.preventDefault();
      }
      navigateTo(target);
    });
  });

  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (PAGES.includes(initialHash) && initialHash !== "home") {
    navigateTo(initialHash, false);
  }

  window.addEventListener("hashchange", () => {
    const nextHash = window.location.hash.replace("#", "").toLowerCase();
    if (PAGES.includes(nextHash)) {
      navigateTo(nextHash, false);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderStudentList();
  setupBatchControls();
  setupContactForm();
  initNavigation();
});
