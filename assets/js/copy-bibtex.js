// Add a copy button to each BibTeX block and make its code keyboard-scrollable.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".bibtex-block").forEach((block) => {
    const code = block.querySelector("pre");
    if (!code) return;

    code.tabIndex = 0;
    code.setAttribute("role", "region");
    code.setAttribute("aria-label", "BibTeX citation");

    if (!navigator.clipboard) return;
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-bibtex";
    copyButton.textContent = "Copy BibTeX";
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        copyButton.textContent = "Copied";
      } catch {
        copyButton.textContent = "Copy failed";
      }
      setTimeout(() => (copyButton.textContent = "Copy BibTeX"), 2000);
    });
    block.querySelector("summary").after(copyButton);
  });
});
