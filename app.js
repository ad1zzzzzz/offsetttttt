const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const handleReduceMotion = (event) => {
  document.body.classList.toggle("reduce-motion", event.matches);
};

handleReduceMotion(reduceMotionQuery);
reduceMotionQuery.addEventListener("change", handleReduceMotion);
