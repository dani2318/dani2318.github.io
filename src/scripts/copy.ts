const status = document.querySelector<HTMLElement>('[data-copy-status]');

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  let timer: number | undefined;

  button.addEventListener('click', async () => {
    const text = button.dataset.copy ?? '';
    let copied = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      copied = false;
    }
    button.textContent = copied ? 'copied' : 'failed';
    if (status) status.textContent = copied ? `Copied ${text}` : `Could not copy ${text}`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = 'copy';
      if (status) status.textContent = '';
    }, 1500);
  });
});

export {};
