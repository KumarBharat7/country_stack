// Get country name from URL query string
const countryName = new URLSearchParams(window.location.search).get('name');
const detailsContainer = document.querySelector('.country-details-container');

// Fetch and display details for the selected country
async function fetchCountryDetails() {
  try {
    // Use REST Countries API to get full details
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=true`);
    const data = await res.json();
    const country = data[0];

    // Update main title and flag
    document.querySelector('h1').textContent = country.name.common;
    const flagImg = document.querySelector('.country-details img');
    flagImg.src = country.flags.svg;
    flagImg.alt = `${country.name.common} flag`;

    // Fill in country details, fallback to '-' if missing
    document.querySelector('.native-name').textContent =
      country.name.nativeName ? Object.values(country.name.nativeName)[0].common : '-';

    document.querySelector('.population').textContent = country.population.toLocaleString();
    document.querySelector('.region').textContent = country.region || '-';
    document.querySelector('.sub-region').textContent = country.subregion || '-';
    document.querySelector('.capital').textContent = country.capital ? country.capital[0] : '-';
    document.querySelector('.top-level-domain').textContent = country.tld ? country.tld.join(', ') : '-';

    // Handle currencies and languages which can be multiple
    document.querySelector('.currencies').textContent = country.currencies
      ? Object.values(country.currencies).map(c => c.name).join(', ')
      : '-';

    document.querySelector('.languages').textContent = country.languages
      ? Object.values(country.languages).join(', ')
      : '-';

    // If borders exist, fetch names and link to their detail pages
    const bordersContainer = document.querySelector('.border-countries');
    if (country.borders) {
      const codesRes = await fetch(`https://restcountries.com/v3.1/alpha?codes=${country.borders.join(',')}`);
      const codesData = await codesRes.json();
      codesData.forEach(borderCountry => {
        const borderEl = document.createElement('a');
        borderEl.href = `country.html?name=${encodeURIComponent(borderCountry.name.common)}`;
        borderEl.textContent = borderCountry.name.common;
        bordersContainer.appendChild(borderEl);
      });
    } else {
      bordersContainer.innerHTML += '<span>None</span>';
    }
  } catch (err) {
    // Fallback UI if request fails
    detailsContainer.innerHTML = `<p>Could not load details.</p>`;
    console.error(err);
  }
}

fetchCountryDetails();
