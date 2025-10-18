const inputColour = document.getElementById("colour-selection__select-colour");
const selectScheme = document.getElementById("colour-selection__select-scheme");
const btnGetColours = document.getElementById(
  "colour-selection__select-colour-btn"
);

const selectedColourDisplay = document.querySelector(
  ".selected-colour-display"
);

async function getData(endpoint, hex, mode) {
  const baseurl = "https://www.thecolorapi.com";

  const response = await fetch(
    `${baseurl}/${endpoint}?hex=${hex.replace("#", "")}&mode=${mode}&count=6`
  );

  const data = await response.json();
  console.log(data);
  return data;
}

async function addColours() {
  const data = await getData(
    "scheme",
    inputColour.value,
    selectScheme.value.toLowerCase()
  );

  console.log(inputColour.value);
  const colours = data.colors;
  let html = "";
  colours.forEach((colour) => {
    const textColour = getContrastColor(colour.hex.value);
    console.log(textColour);
    html += `
    <div class="selected-colour-display__colour" 
    data-hex="${colour.hex.value}"
    style="background-color: ${colour.hex.value}">
    <p style="color:${textColour}">${colour.name.value}<br>${colour.hex.value}</p>
    </div>
    `;
  });
  selectedColourDisplay.innerHTML = html;
}

btnGetColours.addEventListener("click", () => addColours());

// ChatGPT generated function to check contrast of Background
// So that we can call the function to adjust the colour of the text
// Inside each paragraph that displays the text inside of each
// Colour pallete, that way text is never invisible.
// E.G if background is black, text should be white.

function getContrastColor(hex) {
  // Remove # if present
  hex = hex.replace("#", "");

  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  // Calculate brightness (0 = dark, 255 = light)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  // Return black for light backgrounds, white for dark backgrounds
  return brightness > 128 ? "#000000" : "#ffffff";
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("selected-colour-display__colour")) {
    const hex = e.target.dataset.hex;
    navigator.clipboard.writeText(hex);
    alert(`Copied ${hex} to Clipboard`)
  }
});

addColours(); // Call Add colours when the page loads by default, so that the page is populated.