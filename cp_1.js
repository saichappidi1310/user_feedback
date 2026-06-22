// 

// DOM References 
const form           = document.getElementById("feedback-form");
const formCard       = document.querySelector(".form-card");
const nameInput      = document.getElementById("name");
const emailInput     = document.getElementById("email");
const commentsInput  = document.getElementById("comments");
const charFill       = document.getElementById("char-fill");
const charCount      = document.getElementById("char-count");
const cardsContainer = document.getElementById("cards-container");
const MAX_CHARS      = 300;



form.addEventListener("input", (e) => {
  const target = e.target;

  // Clear error for field the user is editing
  clearError(target.name);

  
  if (target.id === "comments") {
    const count      = target.value.length;
    const percentage = (count / MAX_CHARS) * 100;

    charCount.textContent  = `${count} / ${MAX_CHARS}`;
    charFill.style.width   = `${percentage}%`;

    
    if (percentage >= 80) {
      charFill.style.backgroundColor = "var(--danger)";
      charCount.style.color          = "var(--danger)";
    } else if (percentage >= 50) {
      charFill.style.backgroundColor = "var(--warning)";
      charCount.style.color          = "var(--warning)";
    } else {
      charFill.style.backgroundColor = "var(--success)";
      charCount.style.color          = "var(--muted)";
    }
  }
});


const fieldGroups = document.querySelectorAll(".field-group");

fieldGroups.forEach((group) => {
  const tooltip = group.querySelector(".tooltip");

  group.addEventListener("mouseover", (e) => {
    tooltip.classList.add("visible");
    e.stopPropagation(); // stops the document listener from clearing it immediately
  });

  group.addEventListener("mouseout", () => {
    tooltip.classList.remove("visible");
  });
});



document.addEventListener("click", () => {
  document.querySelectorAll(".tooltip.visible").forEach((t) => {
    t.classList.remove("visible");
  });
});

formCard.addEventListener("click", (e) => {
  e.stopPropagation(); // clicks inside the card 
});

//  Validation Helpers 
function showError(fieldName, message) {
  const errorEl = document.getElementById(`${fieldName}-error`);
  const inputEl = document.querySelector(`[name="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
  if (inputEl) inputEl.classList.add("invalid");
}

function clearError(fieldName) {
  const errorEl = document.getElementById(`${fieldName}-error`);
  const inputEl = document.querySelector(`[name="${fieldName}"]`);
  if (errorEl) errorEl.textContent = "";
  if (inputEl) inputEl.classList.remove("invalid");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Form Submit: Validate + Append Feedback Card 
form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent default browser form submission

  const name     = nameInput.value.trim();
  const email    = emailInput.value.trim();
  const comments = commentsInput.value.trim();
  let   isValid  = true;

  if (!name) {
    showError("name", "Name is required.");
    isValid = false;
  }

  if (!email) {
    showError("email", "Email is required.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (!comments) {
    showError("comments", "Feedback cannot be empty.");
    isValid = false;
  }

  if (!isValid) return;

  
  const emptyState = cardsContainer.querySelector(".empty-state");
  if (emptyState) emptyState.remove();

  
  const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const card = document.createElement("div");
  card.classList.add("feedback-card");
  card.innerHTML = `
    <div class="feedback-header">
      <span class="feedback-name">${escapeHTML(name)}</span>
      <span class="feedback-email">${escapeHTML(email)}</span>
    </div>
    <p class="feedback-comment">${escapeHTML(comments)}</p>
    <span class="feedback-time">Submitted at ${timestamp}</span>
  `;

  cardsContainer.prepend(card);

  // Reset form and character counter
  form.reset();
  charFill.style.width           = "0%";
  charFill.style.backgroundColor = "var(--success)";
  charCount.textContent          = "0 / 300";
  charCount.style.color          = "var(--muted)";
});


function escapeHTML(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}