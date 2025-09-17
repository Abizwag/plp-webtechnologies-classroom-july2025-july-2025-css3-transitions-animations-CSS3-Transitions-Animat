/* --------------------------------
   Part 2: JavaScript Functions, Scope, Return Values
---------------------------------- */

// Local vs Global scope demo
let globalCounter = 0;

function incrementCounter(step) {
  // Local scope variable
  let localMessage = `Counter increased by ${step}`;
  globalCounter += step;
  console.log(localMessage);
  return globalCounter; // Return value
}

// Function reuse example
function triggerBoxAnimation() {
  const box = document.getElementById("box");

  // Reusable function to toggle class
  toggleAnimationClass(box, "animate");
}

function toggleAnimationClass(element, className) {
  element.classList.add(className);

  // Remove class after animation to allow re-trigger
  setTimeout(() => {
    element.classList.remove(className);
  }, 1000);
}

// Modal toggle function
function toggleModal() {
  const modal = document.getElementById("modal");
  modal.classList.toggle("hidden");
}
