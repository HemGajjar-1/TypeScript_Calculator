import { calc } from './standard-cal-logic.js';
document.querySelectorAll('#trigDropdown + .dropdown-menu .dropdown-item')
    .forEach((btn) => {
    btn.addEventListener('click', () => {
        console.log(btn.innerText);
    });
});
let theme = "light";
const fun1 = document.getElementById("function-1");
const fun3 = document.getElementById("function-3");
const calculator = document.getElementById("btn-grid");
const historyTab = document.getElementById("history-tab");
const memoryTab = document.getElementById("memory-tab");
const historyList = document.getElementById("history-list");
const memoryListUI = document.getElementById("memory-list");
const clearBtn = document.getElementById("clear-btn");
const changeThemeBtn = document.getElementById("theme-change-btn");
const changeUnitBtn = document.getElementById("deg-unit");
const standardBtn = document.getElementById("standard-btn");
const scientificBtn = document.getElementById("scientific-btn");
standardBtn === null || standardBtn === void 0 ? void 0 : standardBtn.addEventListener("click", changeToStandard);
scientificBtn === null || scientificBtn === void 0 ? void 0 : scientificBtn.addEventListener("click", changeToScientific);
function changeToStandard() {
    changeMode("standard");
    const currentType = document.getElementById("current-type");
    if (currentType)
        currentType.innerHTML = "Standard";
    fun1.classList.add("d-none");
    fun3.classList.add("d-none");
    fun1.classList.remove("d-flex");
    fun3.classList.remove("d-flex");
}
function changeToScientific() {
    changeMode("scientific");
    const currentType = document.getElementById("current-type");
    if (currentType)
        currentType.innerHTML = "Scientific";
    fun1.classList.add("d-flex");
    fun3.classList.add("d-flex");
    fun1.classList.remove("d-none");
    fun3.classList.remove("d-none");
}
export const standardButtons = [
    "%", "CE", "C", "⌫",
    "1/x", "x²", "√x", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "−",
    "1", "2", "3", "+",
    "+/-", "0", ".", "="
];
export const scientificButtons = [
    "2ⁿᵈ", "π", "e", "C", "⌫",
    "x²", "1/x", "|x|", "exp", "mod",
    "√x", "(", ")", "n!", "÷",
    "xʸ", "7", "8", "9", "×",
    "10ˣ", "4", "5", "6", "−",
    "log", "1", "2", "3", "+",
    "ln", "+/-", "0", ".", "="
];
export const scientificButtons2 = [
    "2ⁿᵈ", "π", "e", "C", "⌫",
    "x³", "1/x", "|x|", "exp", "mod",
    "³√x", "(", ")", "n!", "÷",
    "ʸ√x", "7", "8", "9", "×",
    "2ˣ", "4", "5", "6", "−",
    "logᵧx", "1", "2", "3", "+",
    "eˣ", "+/-", "0", ".", "="
];
function changeMode(mode) {
    if (mode === "standard") {
        renderButtons(standardButtons, 4);
    }
    else {
        renderButtons(scientificButtons, 5);
    }
}
function renderButtons(buttonSet, column) {
    if (!calculator)
        return;
    calculator.innerHTML = "";
    calculator.className = `row row-cols-${column} g-1 flex-grow-1`;
    buttonSet.forEach(text => {
        const col = document.createElement("div");
        col.className = "col";
        const btn = document.createElement("button");
        btn.className = (text === "=") ? "btn btn-primary grid-btn-style w-100 h-100 p-3" : "btn btn-light border grid-btn-style w-100 h-100 p-3";
        btn.innerHTML = text;
        col.appendChild(btn);
        calculator.appendChild(col);
    });
}
changeUnitBtn.addEventListener("click", changeUnit);
changeThemeBtn.addEventListener("click", changeTheme);
function changeUnit() {
    let currentUnit = document.getElementById("deg-unit");
    if (!currentUnit)
        return;
    switch (currentUnit.innerHTML) {
        case "DEG":
            currentUnit.innerHTML = "RAD";
            break;
        case "RAD":
            currentUnit.innerHTML = "GRAD";
            break;
        case "GRAD":
            currentUnit.innerHTML = "DEG";
            break;
    }
}
document.addEventListener("DOMContentLoaded", function () {
    changeToStandard();
    calc.renderHistory();
});
function changeTheme() {
    const trigDropdown1 = document.getElementById("trigDropdown1");
    const trigDropdown2 = document.getElementById("trigDropdown2");
    const cssLink = document.getElementById("css-link");
    const menuIcon = document.getElementById("menu-icon");
    const themeBtn = document.getElementById("theme-change-btn");
    if (!trigDropdown1 || !trigDropdown2 || !cssLink || !menuIcon || !themeBtn)
        return;
    if (theme === "light") {
        trigDropdown1.classList.add("btn-dark");
        trigDropdown2.classList.add("btn-dark");
        trigDropdown1.classList.remove("btn-light");
        trigDropdown2.classList.remove("btn-light");
        cssLink.href = "dark_css.css";
        menuIcon.src = "images/menu_white.svg";
        themeBtn.classList.remove("btn-light");
        themeBtn.classList.add("btn-dark");
        themeBtn.innerHTML = "Change Theme ☀️";
        clearBtn.classList.remove("btn-light");
        clearBtn.classList.add("btn-dark");
        theme = "dark";
    }
    else {
        trigDropdown1.classList.add("btn-light");
        trigDropdown2.classList.add("btn-light");
        trigDropdown1.classList.remove("btn-dark");
        trigDropdown2.classList.remove("btn-dark");
        cssLink.href = "light_css.css";
        menuIcon.src = "images/menu_black.svg";
        themeBtn.classList.remove("btn-dark");
        themeBtn.classList.add("btn-light");
        themeBtn.innerHTML = "Change Theme 🌙";
        clearBtn.classList.remove("btn-dark");
        clearBtn.classList.add("btn-light");
        theme = "light";
    }
}
historyTab.addEventListener("click", () => {
    historyList.classList.remove("d-none");
    memoryListUI.classList.add("d-none");
    clearBtn.classList.remove("d-none");
    historyTab.classList.add("active-tab");
    memoryTab.classList.remove("active-tab");
});
memoryTab.addEventListener("click", () => {
    memoryListUI.classList.remove("d-none");
    historyList.classList.add("d-none");
    clearBtn.classList.add("d-none");
    memoryTab.classList.add("active-tab");
    historyTab.classList.remove("active-tab");
});
export { changeToStandard, changeToScientific, renderButtons, };
