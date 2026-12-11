(() => {
  const rows = Array.from(document.querySelectorAll(".work-row[data-project]"));
  const panels = Array.from(document.querySelectorAll(".work-preview__panel[data-panel]"));

  if (rows.length && panels.length) {
    const activate = (slug) => {
      rows.forEach((row) => {
        row.classList.toggle("is-active", row.dataset.project === slug);
      });
      panels.forEach((panel) => {
        const active = panel.dataset.panel === slug;
        panel.classList.toggle("is-active", active);
        panel.setAttribute("aria-hidden", active ? "false" : "true");
      });
    };

    rows.forEach((row) => {
      const slug = row.dataset.project;
      row.addEventListener("pointerenter", () => activate(slug));
      row.addEventListener("focus", () => activate(slug));
    });

    activate(rows[0].dataset.project);
  }

  const copyButton = document.querySelector("[data-copy-email]");
  const copyStatus = document.querySelector(".copy-status");

  if (copyButton && copyStatus) {
    let resetTimer;

    const writeClipboard = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }

      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-1000px";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();

      const copied = document.execCommand("copy");
      field.remove();

      if (!copied) {
        throw new Error("copy failed");
      }
    };

    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email;

      try {
        await writeClipboard(email);
        copyStatus.textContent = copyButton.dataset.copied;
      } catch {
        copyStatus.textContent = copyButton.dataset.failed;
      }

      copyStatus.dataset.visible = "true";
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyStatus.dataset.visible = "false";
        copyStatus.textContent = "";
      }, 2600);
    });
  }
})();
