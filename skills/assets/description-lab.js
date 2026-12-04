/*
 * Reusable "description lab": live feedback while writing a skill or subagent description.
 * Markup:
 *   <div class="lab" data-max="1536" data-template-id="tpl" data-output-id="out" data-storage="lab-key">
 *     <textarea></textarea>
 *     <div class="count"></div>
 *     <ul class="rules">
 *       <li data-pattern="regex" data-flags="i">Human-readable rule</li>
 *     </ul>
 *   </div>
 *   Optional: <script type="text/plain" id="tpl">...{{DESCRIPTION}}...</script> and <pre id="out"></pre>
 *   plus <button data-copy="out">Copy</button>.
 * Rules pass when the regex matches the text. A rule with data-max-chars passes when length <= that.
 */
(function () {
  document.querySelectorAll(".lab").forEach((lab) => {
    const ta = lab.querySelector("textarea");
    const count = lab.querySelector(".count");
    const max = Number(lab.dataset.max || 1536);
    const rules = [...lab.querySelectorAll(".rules li")];
    const tpl = lab.dataset.templateId && document.getElementById(lab.dataset.templateId);
    const out = lab.dataset.outputId && document.getElementById(lab.dataset.outputId);
    const store = lab.dataset.storage && "teach:" + lab.dataset.storage;
    if (store && localStorage.getItem(store)) ta.value = localStorage.getItem(store);

    function update() {
      const text = ta.value.trim();
      if (count) count.textContent = `${text.length} / ${max} characters`;
      rules.forEach((r) => {
        let pass;
        if (r.dataset.maxChars) pass = text.length > 0 && text.length <= Number(r.dataset.maxChars);
        else pass = new RegExp(r.dataset.pattern, r.dataset.flags || "i").test(text);
        r.classList.toggle("pass", pass);
      });
      if (tpl && out) {
        const oneLine = text.replace(/\s+/g, " ").replace(/"/g, '\\"') || "<write your description above>";
        out.textContent = tpl.textContent.trim().replace("{{DESCRIPTION}}", `"${oneLine}"`);
      }
      if (store) localStorage.setItem(store, ta.value);
    }
    ta.addEventListener("input", update);
    update();
  });

  document.querySelectorAll("button[data-copy]").forEach((b) => {
    b.addEventListener("click", async () => {
      const src = document.getElementById(b.dataset.copy);
      await navigator.clipboard.writeText(src.textContent);
      const old = b.textContent; b.textContent = "Copied"; setTimeout(() => (b.textContent = old), 1200);
    });
  });
})();
