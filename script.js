document.querySelector('.newsletter')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector('input[type="email"]');

  if (!input || !input.value.trim()) {
    return;
  }

  const button = event.currentTarget.querySelector('button');
  const email = input.value.trim();

  if (button) {
    const originalText = button.textContent;
    button.textContent = 'Subscribed ✓';
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      input.value = '';
    }, 2200);
  }

  console.info(`Captured newsletter interest from: ${email}`);
});
