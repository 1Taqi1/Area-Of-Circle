const input = document.getElementById("mytext");
const button = document.getElementById("mySubmit");
const result = document.getElementById("myH3");
const formula = document.getElementById("myFormula");

function showError(message) {
    result.classList.add("error");
    result.textContent = message;
    formula.textContent = "";
    input.focus();
}

function calculateArea() {
    const radius = parseFloat(input.value);

    if (Number.isNaN(radius) || radius <= 0) {
        showError("Enter a radius greater than 0.");
        return;
    }

    const area = Math.PI * radius ** 2;
    const formatted = area.toLocaleString(undefined, { maximumFractionDigits: 2 });

    result.classList.remove("error");
    result.textContent = `${formatted} cm²`;
    formula.textContent = `π × ${radius}² = ${formatted}`;
}

button.addEventListener("click", calculateArea);

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        calculateArea();
    }
});