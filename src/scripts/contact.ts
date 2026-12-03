const form = document.querySelector<HTMLFormElement>('[data-contact-form]');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button')!;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const report = (text: string, error = false) => {
    status.textContent = text;
    status.classList.toggle('err', error);
  };

  const data = new FormData(form);
  button.disabled = true;
  report('sending…');
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: AbortSignal.timeout(15000),
    });
    const result: { success?: boolean } = await response.json();
    if (!response.ok || !result.success) throw new Error(`HTTP ${response.status}`);
    form.reset();
    report('message sent. thanks!');
  } catch {
    report('could not send. your text is still here: try again or use a link above.', true);
  } finally {
    button.disabled = false;
  }
});

export {};
