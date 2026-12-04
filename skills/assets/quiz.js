/*
 * Reusable quiz component.
 * Markup:
 *   <div class="quiz" id="quiz-x">
 *     <div class="q" data-answer="2" data-why="Explanation shown after answering.">
 *       <p class="prompt">Question?</p>
 *       <label><input type="radio" name="q1"> option 0</label> ...
 *       <div class="feedback"></div>
 *     </div>
 *     <p class="score"></p>
 *   </div>
 * data-answer is the 0-based index of the correct option. First pick counts toward the score.
 */
(function () {
  function init(quiz) {
    const qs = [...quiz.querySelectorAll(".q")];
    const scoreEl = quiz.querySelector(".score");
    let answered = 0, right = 0;
    qs.forEach((q) => {
      const labels = [...q.querySelectorAll("label")];
      const answer = Number(q.dataset.answer);
      const fb = q.querySelector(".feedback");
      let first = true;
      labels.forEach((label, i) => {
        label.querySelector("input").addEventListener("change", () => {
          labels.forEach((l) => l.classList.remove("correct", "wrong"));
          const ok = i === answer;
          label.classList.add(ok ? "correct" : "wrong");
          fb.className = "feedback " + (ok ? "ok" : "no");
          fb.textContent = ok ? "Correct. " + (q.dataset.why || "") : "Not quite. Try again: recall before you re-read.";
          if (first) { first = false; answered++; if (ok) right++; }
          if (scoreEl) scoreEl.textContent = `First-try score: ${right} / ${answered} of ${qs.length}`;
        });
      });
    });
  }
  document.querySelectorAll(".quiz").forEach(init);
})();
