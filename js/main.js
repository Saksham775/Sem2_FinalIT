// ===== STACKED CARDS SLIDER =====
let stackCurrent = 0;
const totalCards = 3;

function updateStack() {
  const cards = document.querySelectorAll('.stack-card');
  const dots = document.querySelectorAll('.stack-dot');

  cards.forEach((card, i) => {
    card.classList.remove('pos-0', 'pos-1', 'pos-2', 'pos-hidden');
    const offset = (i - stackCurrent + totalCards) % totalCards;
    if (offset === 0) card.classList.add('pos-0');
    else if (offset === 1) card.classList.add('pos-1');
    else if (offset === 2) card.classList.add('pos-2');
    else card.classList.add('pos-hidden');
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === stackCurrent);
  });
}

function stackNext() {
  stackCurrent = (stackCurrent + 1) % totalCards;
  updateStack();
}

function stackPrev() {
  stackCurrent = (stackCurrent - 1 + totalCards) % totalCards;
  updateStack();
}

function stackGoto(index) {
  stackCurrent = index;
  updateStack();
}

// auto advance every 4 seconds
setInterval(stackNext, 4000);

// initialize on load
updateStack();


// ===== LIGHTBOX =====
function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    const img = this.querySelector('img');
    const caption = this.querySelector('.gallery-caption').textContent;
    openLightbox(img.src, caption);
  });
});

document.getElementById('lightbox') &&
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});


// ===== CONTACT FORM VALIDATION =====
function validateForm() {
  let isValid = true;

  document.querySelectorAll('.error-msg').forEach(e => e.classList.remove('visible'));
  document.querySelectorAll('input, select, textarea').forEach(e => e.classList.remove('error'));
  document.getElementById('formSuccess').classList.remove('visible');

  const name = document.getElementById('fullname');
  if (name.value.trim().length < 3) {
    document.getElementById('nameError').classList.add('visible');
    name.classList.add('error');
    isValid = false;
  }

  const email = document.getElementById('email');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    document.getElementById('emailError').classList.add('visible');
    email.classList.add('error');
    isValid = false;
  }

  const subject = document.getElementById('subject');
  if (subject.value === '') {
    document.getElementById('subjectError').classList.add('visible');
    subject.classList.add('error');
    isValid = false;
  }

  const message = document.getElementById('message');
  if (message.value.trim().length < 20) {
    document.getElementById('messageError').classList.add('visible');
    message.classList.add('error');
    isValid = false;
  }

  if (isValid) {
    document.getElementById('formSuccess').classList.add('visible');
    document.getElementById('fullname').value = '';
    document.getElementById('email').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('message').value = '';
    document.getElementById('hearabout').value = '';
  }
}