// Run after the DOM is fully loaded
window.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in by checking localStorage
  const loggedIn = localStorage.getItem('loggedIn');

  // If not logged in, redirect to login page
  if (loggedIn !== 'true') window.location.href = 'login.html';

  // Insert the stored username into the header if available
  const username = localStorage.getItem('username');
  const usernameEl = document.querySelector('.username');
  if (username && usernameEl) usernameEl.textContent = username;
});

// Simple logout function: clears login info and redirects
function logout() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('username');
  window.location.href = 'login.html';
}
