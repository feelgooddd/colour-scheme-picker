const inputColour = document.getElementById("colour-selection__select-colour");
const selectScheme = document.getElementById("colour-selection__select-scheme");
const btnGetColours = document.getElementById(
  "colour-selection__select-colour-btn"
);

const selectedColourDisplay = document.querySelector(
  ".selected-colour-display"
);

//Get the data from the API, pass in the endpoint, hex and the mode.
async function getData(endpoint, hex, mode) {
  const baseurl = "https://www.thecolorapi.com";

  const response = await fetch(
    `${baseurl}/${endpoint}?hex=${hex.replace("#", "")}&mode=${mode}&count=6`
  );

  const data = await response.json();
  console.log(data);
  return data;
}

// Function to populate the div with the selected Colour.
// Calls getData and passes it the data from the inputs.
// *Future Note: Separation of Concerns, this should be split into 2 functions*
// **1 Function to render divs and 1 function to Add the colours and call getData**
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

//Event listener on the Get Colour Scheme Button which invokes addColours.
btnGetColours.addEventListener("click", () => addColours());

// Function to copy colour to clipboard.
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("selected-colour-display__colour")) {
    const hex = e.target.dataset.hex;
    navigator.clipboard.writeText(hex);
    alert(`Copied ${hex} to Clipboard`)
  }
});

// Call Add colours when the page loads by default, so that the page is populated.
addColours(); 




// ChatGPT generated function to check contrast of Background.
// We can call the function to adjust the colour of the text
// inside each paragraph, that displays the text inside of each
// colour pallette. This way the text is never invisible.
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

