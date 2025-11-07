// Tema toggle
const btn = document.getElementById('themeBtn');
btn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
}

// Tahun otomatis
document.getElementById('year').textContent = new Date().getFullYear();

// Form handler
function handleSubmit(e) {
  e.preventDefault();
  alert('Terima kasih! Pesan Anda telah dikirim.');
  e.target.reset();
}
