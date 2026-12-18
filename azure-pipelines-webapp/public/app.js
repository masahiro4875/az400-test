fetch('/api/message')
  .then((response) => response.json())
  .then((data) => {
    document.querySelector('#message').textContent = data.message;
    document.querySelector('#build-id').textContent = data.buildId;
  })
  .catch(() => {
    document.querySelector('#message').textContent = 'APIに接続できませんでした。';
  });
