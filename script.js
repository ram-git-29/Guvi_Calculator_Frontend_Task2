document.addEventListener("DOMContentLoaded", () => {
  const calculator = document.getElementById("calculator");

  // Display
  const display = document.createElement("input");
  display.setAttribute("readonly", true);
  display.className = "display";
  calculator.appendChild(display);

  // Buttons layout
  const buttons = [
    "C", "←", ".", "×",
    "7", "8", "9", "÷",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", "00", "="
  ];

  const buttonGrid = document.createElement("div");
  buttonGrid.className = "button-grid";
  calculator.appendChild(buttonGrid);

  let input = "";

  const convertSymbol = (val) => {
    if (val === "×") return "*";
    if (val === "÷") return "/";
    return val;
  };

  buttons.forEach(value => {
    const btn = document.createElement("button");
    btn.textContent = value;

    // Style classes
    if (["+", "-", "×", "÷", "."].includes(value)) btn.classList.add("operator");
    if (value === "C") btn.classList.add("clear");
    if (value === "=") btn.classList.add("equal");

    btn.addEventListener("click", () => {
      if (value === "C") {
        input = "";
      } else if (value === "←") {
        input = input.slice(0, -1);
      } else if (value === "=") {
        try {
          input = eval(input.replace(/×/g, "*").replace(/÷/g, "/")).toString();
        } catch {
          input = "Error";
        }
      } else {
        input += convertSymbol(value);
      }
      display.value = input;
    });

    buttonGrid.appendChild(btn);
  });

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    if (/\d/.test(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
      input += e.key;
    } else if (e.key === "Backspace") {
      input = input.slice(0, -1);
    } else if (e.key === "Enter") {
      try {
        input = eval(input).toString();
      } catch {
        input = "Error";
      }
    } else {
      alert("Only numbers are allowed");
    }
    display.value = input;
  });
});
