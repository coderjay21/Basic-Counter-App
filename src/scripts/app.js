import { increment, decrement, reset } from "./counter.js";
import { incrementButton, decrementButton, resetButton } from "./dom.js";


// Event listeners
incrementButton.addEventListener("click", increment);
decrementButton.addEventListener("click", decrement);
resetButton.addEventListener("click", reset);