import { count, setCount } from './state.js';
import { counterDisplay, stepInput, stepError } from './dom.js';

function getStepValue() {
    return parseInt(stepInput.value) || 1;
}

stepInput.addEventListener("input", () => {
    const value = stepInput.value;

    if (value === "") {
        resetError();
        return;
    }

    const num = Number(value);
    const min = Number(stepInput.min);
    const max = Number(stepInput.max);

    if (isNaN(num) || num < min || num > max) {
        showError();
    } else {
        resetError();
    }

    if (stepInput.value < min) {
        stepInput.value = 0;
    }else if (stepInput.value > max) {
        stepInput.value = 100;
    }

});




function showError() {
    stepInput.classList.add("input-error");
    stepError.style.display = "block";
    stepInput.style.borderColor = "red";
}

function resetError() {
    stepInput.classList.remove("input-error");
    stepError.style.display = "none";
    stepInput.style.borderColor = "blue";
}


export function increment() {
    setCount(count + getStepValue())
    updateUI()
}
export function decrement() {
    setCount(count - getStepValue())
    updateUI()
}
export function reset() {
    setCount(0)
    updateUI()
}
export function updateUI() {
    counterDisplay.textContent = count;
}

