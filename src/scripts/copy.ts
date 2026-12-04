/* [data-copy]: a button that copies its text and says so. */
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
  const label = b.textContent!;
  let t = 0;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { return; }
    b.style.minWidth = `${b.offsetWidth}px`;
    b.textContent = "Copied";
    clearTimeout(t);
    t = window.setTimeout(() => (b.textContent = label), 1600);
  });
});
