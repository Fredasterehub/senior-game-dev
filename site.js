document.querySelectorAll('[data-host]').forEach(link => {
  link.addEventListener('click', () => {
    const choice = document.getElementById('host-' + link.dataset.host);
    choice.open = true;
  });
});
document.querySelectorAll('.copy').forEach(button => {
  const prompt = button.previousElementSibling;
  button.hidden = false;
  let reset;
  button.addEventListener('click', async () => {
    try {
      const prefix = button.closest('.guide-list') ? 'Read senior-game-dev/SKILL.md and use the relevant guides. ' : '';
      await navigator.clipboard.writeText(prefix + prompt.innerText.trim());
      button.textContent = 'Copied ✓';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Text selected — copy manually';
    }
    document.getElementById('copy-state').textContent = button.textContent;
    clearTimeout(reset);
    reset = setTimeout(() => {
      button.textContent = 'Copy prompt';
      document.getElementById('copy-state').textContent = '';
    }, 2600);
  });
});
