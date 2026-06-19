// Stage 1: no real backend yet — just simulate login and move to dashboard.
// In a later stage (once your Express backend is ready) this will become
// a fetch() call to your /api/login route.

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function (e) {
  e.preventDefault(); // stop page reload

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) {
    alert('Please enter both username and password.');
    return;
  }

  // Placeholder "auth" — replace with real API call later
  window.location.href = 'dashboard.html';
});
