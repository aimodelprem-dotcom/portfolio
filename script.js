{
  document.getElementById('year').textContent = new Date().getFullYear();

  const button = document.getElementById('copy');
  const status = document.getElementById('status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Copying is blocked here. Select the address above instead.';
    }
  });
}
