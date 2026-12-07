const itemsGrid = document.getElementById('items-grid');
const itemsStatus = document.getElementById('items-status');
const refreshInterval = 5 * 60 * 1000;

async function loadItems() {
  try {
    const response = await fetch('http://127.0.0.1:8000/items', {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      throw new Error(`Сервер вернул ошибку ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data.data)) {
      throw new Error('В ответе сервера нет списка предметов.');
    }

    const cards = data.data.map((item) => {
      const card = document.createElement('a');
      card.className = 'item-card';
      card.href = item.href;

      const image = document.createElement('img');
      image.src = item.image;
      image.alt = item.title;
      image.className = 'content-image';

      const info = document.createElement('div');
      info.className = 'item-card__info';

      const category = document.createElement('span');
      category.className = 'eyebrow';
      category.textContent = 'Предмет';

      const title = document.createElement('h2');
      title.textContent = item.title;

      const description = document.createElement('p');
      description.textContent = item.description;

      const more = document.createElement('span');
      more.className = 'card-more';
      more.textContent = 'Читать статью →';

      info.append(category, title, description, more);
      card.append(image, info);
      return card;
    });

    itemsGrid.replaceChildren(...cards);
    itemsStatus.textContent = cards.length ? '' : 'Предметов пока нет.';
  } catch (error) {
    itemsStatus.textContent = 'Не удалось загрузить предметы. Повторим через 5 минут.';
    console.error(error);
  }
}

loadItems();
setInterval(loadItems, refreshInterval);
