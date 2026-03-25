// ✅ Select the theme changer element and the icon inside it
const themeChanger = document.querySelector('.theme-changer');
const themeIcon = themeChanger.querySelector('i');

/**
 * ✅ Update the theme label and icon.
 * If light mode is active -> show sun icon and "Light Mode"
 * Else -> show moon icon and "Dark Mode"
 */
function updateThemeLabel() {
  if (document.body.classList.contains('light')) {
    // Switch to sun icon for light mode
    themeIcon.classList.remove('ri-moon-line');
    themeIcon.classList.add('ri-sun-line');
    themeChanger.innerHTML = `<i class="ri-sun-line"></i> Light Mode`;
  } else {
    // Switch to moon icon for dark mode
    themeIcon.classList.remove('ri-sun-line');
    themeIcon.classList.add('ri-moon-line');
    themeChanger.innerHTML = `<i class="ri-moon-line"></i> Dark Mode`;
  }
}

/**
 * ✅ When the theme toggle is clicked:
 * - Toggle the 'light' class on the body
 * - Update the label
 * - Save the preference in localStorage
 */
themeChanger.addEventListener('click', () => {
  document.body.classList.toggle('light');
  updateThemeLabel();
  localStorage.setItem(
    'theme',
    document.body.classList.contains('light') ? 'light' : 'dark'
  );
});

/**
 * ✅ On page load:
 * - Load the saved theme (if any) from localStorage
 * - Apply it by adding the 'light' class if needed
 * - Update the label/icon accordingly
 */
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
  }
  updateThemeLabel();
});
