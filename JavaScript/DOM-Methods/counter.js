// Update a simple counter value when buttons are clicked.
let count = 0;

if (typeof document !== "undefined") {
  const countSpan = document.getElementById("countValue");
  const incBtn = document.getElementById("incBtn");
  const resetBtn = document.getElementById("resetBtn");

  if (countSpan && incBtn && resetBtn) {
    incBtn.addEventListener("click", function () {
      count = count + 1;
      countSpan.textContent = String(count);
    });

    resetBtn.addEventListener("click", function () {
      count = 0;
      countSpan.textContent = "0";
    });
  }
}
