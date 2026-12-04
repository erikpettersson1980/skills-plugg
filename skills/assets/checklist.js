/*
 * Reusable checklist component: <label class="check" data-key="unique-key"><input type="checkbox"><span>Step</span></label>
 * State persists in localStorage so you can come back to a half-done lesson.
 */
(function () {
  document.querySelectorAll(".check[data-key]").forEach((el) => {
    const key = "teach:" + el.dataset.key;
    const box = el.querySelector("input");
    box.checked = localStorage.getItem(key) === "1";
    el.classList.toggle("done", box.checked);
    box.addEventListener("change", () => {
      localStorage.setItem(key, box.checked ? "1" : "0");
      el.classList.toggle("done", box.checked);
    });
  });
})();
