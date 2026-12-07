import { Request } from './Request.js';

const form = document.getElementById('request-form');
const submitButton = form.querySelector('button[type="submit"]');
const requestStatus = document.getElementById('request-status');

const validationRules = [
  ['request-name', 'input'],
  ['request-email', 'input'],
  ['request-topic', 'change'],
  ['request-message', 'input'],
  ['consent', 'change'],
];

function showError(field, error, message) {
  error.textContent = message;
  if (message) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
}

function getError(field) {
  return field.validity.valid ? '' : field.validationMessage;
}

const validatedFields = validationRules.map(([id, eventName]) => {
  const field = id === 'consent'
    ? form.querySelector('[name="consent"]')
    : document.getElementById(id);
  const errorId = id === 'consent' ? 'consent-error' : `${id.replace('request-', '')}-error`;
  const error = document.getElementById(errorId);

  field.addEventListener(eventName, () => showError(field, error, getError(field)));
  return { field, error };
});

form.noValidate = true;

form.addEventListener('reset', () => {
  for (const { field, error } of validatedFields) {
    showError(field, error, '');
  }
  requestStatus.textContent = '';
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  requestStatus.textContent = '';
  let firstInvalidField;

  for (const { field, error } of validatedFields) {
    const message = getError(field);
    showError(field, error, message);
    if (message && !firstInvalidField) firstInvalidField = field;
  }

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  const fields = new FormData(form);
  const request = new Request({
    name: fields.get('name').trim(),
    email: fields.get('email').trim(),
    topic: fields.get('topic'),
    message: fields.get('message').trim(),
    consent: fields.get('consent') === 'on',
  });

  submitButton.disabled = true;
  requestStatus.textContent = 'Отправка…';

  try {
    const response = await fetch(form.action, {
      method: form.method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      requestStatus.textContent = `Сервер вернул ошибку ${response.status}.`;
      return;
    }
    const result = await response.json();

    request.printToConsole();
    form.reset();
    requestStatus.textContent = result.data?.[0]?.message || 'Данные отправлены.';
  } catch (error) {
    requestStatus.textContent = 'Не удалось отправить данные. Проверьте, что сервер запущен.';
    console.error(error);
  } finally {
    submitButton.disabled = false;
  }
});
