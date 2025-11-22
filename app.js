const inputField = document.getElementById("input-field");
const outputField = document.getElementById("output-field");
const buttons = document.querySelectorAll("button");
const fontSizeInput = document.getElementById("fontSizeInput");
const fontSizeSlider = document.getElementById("fontSizeSlider");
const textColorPicker = document.getElementById("textColorPicker")
const bgColorPicker = document.getElementById("bgColorPicker")

// Sync input to output
inputField.addEventListener("keyup", () => {
  outputField.innerHTML = inputField.value;
});

// Update font size when number changes
fontSizeInput.addEventListener("input", function () {
  let size = fontSizeInput.value;
  outputField.style.fontSize = size + "px"; // Use outputField
  fontSizeSlider.value = size; // sync slider
});

// Update font size when slider changes
fontSizeSlider.addEventListener("input", function () {
  let size = fontSizeSlider.value;
  outputField.style.fontSize = size + "px"; // Use outputField
  fontSizeInput.value = size; // sync number box
});

// Color Picker
textColorPicker.addEventListener("input", function(){
  outputField.style.color = textColorPicker.value;
})

// Color Picker
bgColorPicker.addEventListener("input", function(){
  outputField.style.backgroundColor = bgColorPicker.value;
})


// Buttons actions
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("uppercase")) {
      outputField.innerHTML = outputField.innerHTML.toUpperCase();
    } else if (btn.classList.contains("lowercase")) {
      outputField.innerHTML = outputField.innerHTML.toLowerCase();
    } else if (btn.classList.contains("capitalize")) {
      // Capitalize first letter of each word
      outputField.innerHTML = outputField.innerHTML
        .split(" ")
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");
    } else if (btn.classList.contains("bold")) {
      outputField.style.fontWeight =
        outputField.style.fontWeight === "900" ? "400" : "900"; // toggle
    } else if (btn.classList.contains("italic")) {
      outputField.style.fontStyle =
        outputField.style.fontStyle === "italic" ? "normal" : "italic"; // toggle
    } else if (btn.classList.contains("underline")) {
      outputField.style.textDecoration =
        outputField.style.textDecoration === "underline" ? "none" : "underline"; // toggle
    }
  });
});
