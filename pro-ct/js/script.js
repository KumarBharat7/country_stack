// ✅ Get important DOM elements for countries list, search, and region filter
const countriesContainer = document.querySelector('.countries-container');
const searchInput = document.querySelector('.search-container input');
const openRegionBtn = document.getElementById("openRegionBtn");

// ✅ Get side window and region filter elements
const sideWindow = document.querySelector(".side-window");
const closeWindow = document.querySelector(".close-window");
const regionOptions = document.querySelectorAll(".region-option");

// ✅ Create a paused GSAP timeline for side window slide animation
const tl = gsap.timeline({ paused: true });
tl.to(".side-window", {
  right: 0,
  duration: 0.4,
  ease: "power2.out"
});

// ✅ Store all countries data globally so filters can reuse it
let allCountriesData = [];

// ✅ Fetch all countries data from REST Countries API
async function fetchCountries() {
  try {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population');
    const data = await res.json();
    allCountriesData = data; // ✅ Store for reuse
    renderCountries(data);   // ✅ Initial render
  } catch (err) {
    countriesContainer.innerHTML = `<p>Failed to load countries.</p>`;
    console.error(err);
  }
}

// ✅ Render countries to the page by creating cards for each
function renderCountries(data) {
  countriesContainer.innerHTML = ''; // ✅ Clear existing content

  data.forEach(country => {
    const card = document.createElement('a');
    card.className = 'country-card';
    card.href = `country.html?name=${encodeURIComponent(country.name.common)}`;
    card.innerHTML = `
      <img src="${country.flags.svg}" alt="${country.name.common} flag" />
      <div class="card-text">
        <h3 class="card-title">${country.name.common}</h3>
        <p><b>Population:</b> ${country.population.toLocaleString()}</p>
        <p><b>Region:</b> ${country.region}</p>
        <p><b>Capital:</b> ${country.capital?.[0] || '-'}</p>
      </div>
    `;
    countriesContainer.appendChild(card);
  });
}

// ✅ Fetch countries on page load
fetchCountries();

// ✅ Open side filter window when button clicked
openRegionBtn.addEventListener("click", () => {
  tl.play();
});

// ✅ Close side window when close icon clicked
closeWindow.addEventListener("click", () => {
  tl.reverse();
});

// ✅ When a region option is clicked, filter countries by region
regionOptions.forEach(btn => {
  btn.addEventListener("click", () => {
    const region = btn.dataset.region;
    const filtered = allCountriesData.filter(c => c.region === region);
    renderCountries(filtered);
    tl.reverse(); // ✅ Close side window after filtering
  });
});

// ✅ Search countries by name on input change
searchInput.addEventListener('input', e => {
  const val = e.target.value.toLowerCase();
  const filtered = allCountriesData.filter(c => c.name.common.toLowerCase().includes(val));
  renderCountries(filtered);
});
