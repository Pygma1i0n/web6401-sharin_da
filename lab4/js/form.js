import { Request } from './Request.js';

const form = document.querySelector('#request-form');
const status = document.querySelector('#request-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const request = new Request({
    name: formData.get('name').trim(),
    email: formData.get('email').trim(),
    topic: formData.get('topic'),
    message: formData.get('message').trim(),
  });

  // Выводим созданный объект в консоль браузера.
  request.printToConsole();
});
