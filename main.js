// MUSIC PAGE: equalizer + only-one-at-a-time
let currentAudio = null;

function showEqualizer(audio) {
  if (currentAudio && currentAudio !== audio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentAudio = audio;

  document.querySelectorAll('.equalizer').forEach(eq => {
    eq.style.display = 'none';
    eq.innerHTML = '';
  });

  const eq = audio.previousElementSibling;
  eq.style.display = 'flex';
  eq.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';
}

function hideEqualizer(audio) {
  const eq = audio.previousElementSibling;
  eq.style.display = 'none';
  eq.innerHTML = '';
}

// CONTACT PAGE: Formspree success message (progressive enhancement)
const form = document.getElementById('contactForm');
if (form) {
  const successMessage = document.getElementById('successMessage');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const res = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      successMessage.style.display = 'block';
      form.reset();
    } else {
      successMessage.textContent = '⚠️ Oops! Something went wrong.';
      successMessage.style.display = 'block';
    }
  });
}