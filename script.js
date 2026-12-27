// НАСТРОЙКА КАРТИНОК ДЛЯ БАННЕРОВ
const BANNER_IMAGES = {
  catalog: "https://i.pinimg.com/originals/ca/b1/59/cab159034900e780351a086594b5f5d3.jpg", // Баннер «Отдельные каталоги книг...»
  event: "https://cdn.culture.ru/images/9674a3d7-fe45-55eb-ae91-c9be6eab3006"    // Баннер «Ночь при свечах в LUMEN LIBRARY»
};

function applyBannerImages() {
  const heroCatalog = document.getElementById("hero-catalog");
  const heroEvent = document.getElementById("hero-event");

  if (heroCatalog && BANNER_IMAGES.catalog) {
    heroCatalog.style.backgroundImage = `linear-gradient(90deg, rgba(20, 32, 25, 0.88) 0%, rgba(20, 32, 25, 0.45) 100%), url('${BANNER_IMAGES.catalog}')`;
  }

  if (heroEvent && BANNER_IMAGES.event) {
    heroEvent.style.backgroundImage = `linear-gradient(90deg, rgba(25, 22, 18, 0.88) 0%, rgba(25, 22, 18, 0.45) 100%), url('${BANNER_IMAGES.event}')`;
  }
}

applyBannerImages();

// БАЗА КНИГ И ПЕРИОДИКИ С ОБЛОЖКАМИ
const BOOKS = [
  {
    id: 1,
    title: "Задача трёх тел",
    author: "Лю Цысинь",
    genre: "Фантастика",
    year: "2016 г.",
    fund: "fiction",
    cover: "https://avatars.mds.yandex.net/get-mpic/5151433/2a0000019b0ef430265f18560fd69d9bbfb8/orig",
    isNew: true
  },
  {
    id: 2,
    title: "Книжный вор",
    author: "Маркус Зусак",
    genre: "Проза",
    year: "2023 г.",
    fund: "fiction",
    cover: "https://content.img-gorod.ru/pim/products/images/78/2a/0194e41e-e24c-7db6-a7e8-d65690b5782a.jpg",
    isNew: true
  },
  {
    id: 3,
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    genre: "Классика",
    year: "2019 г.",
    fund: "fiction",
    cover: "https://content.img-gorod.ru/pim/products/images/4c/3c/019e3a30-804b-7f9d-973a-3c5c92c74c3c.jpg",
    isNew: false
  },
  {
    id: 4,
    title: "Вафельное сердце",
    author: "Мария Парр",
    genre: "Проза",
    year: "2020 г.",
    fund: "fiction",
    cover: "https://avatars.mds.yandex.net/i?id=8cb6c6d2f6ff8a3c8d8a6c6ea70b82f8_l-9214169-images-thumbs&n=13",
    isNew: true
  },
  {
    id: 5,
    title: "Джейн Эйр",
    author: "Шарлотта Бронте",
    genre: "Классика",
    year: "1847 г.",
    fund: "fiction",
    cover: "https://content.img-gorod.ru/pim/products/images/d7/58/01939312-245e-7837-88cd-3a5f5b43d758.jpg",
    isNew: false
  },
  {
    id: 6,
    title: "Хроники Нарнии",
    author: "Клайв Стейплз Льюис",
    genre: "Фантастика",
    year: "2021 г.",
    fund: "fiction",
    cover: "https://avatars.mds.yandex.net/get-mpic/12375780/2a00000193d45762770338166cc6893568e9/orig",
    isNew: false
  },
  {
    id: 7,
    title: "Космос внутри нас",
    author: "Карл Саган",
    genre: "Наука и история",
    year: "2023 г.",
    fund: "science",
    cover: "https://avatars.mds.yandex.net/i?id=fec18116263a99e21d9d091e108b6a2d_l-5266248-images-thumbs&n=13",
    isNew: true
  },
  {
    id: 8,
    title: "Истоки морали",
    author: "Франс де Вааль",
    genre: "Наука и история",
    year: "2017 г.",
    fund: "science",
    cover: "https://alpinabook.ru/upload/iblock/6ca/6ca2d8a13cbc19a74a50411736764710.jpg",
    isNew: false
  },
  {
    id: 9,
    title: "Теория всего",
    author: "Стивен Хокинг",
    genre: "Наука и история",
    year: "2012 г.",
    fund: "science",
    cover: "https://content.img-gorod.ru/pim/products/images/5b/fa/019b2ff7-59b5-7dd4-a169-05c47bda5bfa.jpg",
    isNew: false
  },
  {
    id: 10,
    title: "«Наука и жизнь»",
    author: "Ежемесячное издание",
    genre: "Журналы",
    year: "№12, 2026 г.",
    fund: "periodicals",
    cover: "https://avatars.mds.yandex.net/i?id=d268c40133ed544b455863d6f1d8d63f_l-4055065-images-thumbs&n=13",
    isNew: true
  },
  {
    id: 11,
    title: "«Вокруг света»",
    author: "Ежемесячное издание",
    genre: "Журналы",
    year: "№12, 2026 г.",
    fund: "periodicals",
    cover: "https://avatars.mds.yandex.net/get-mpic/15174538/2a0000019743987a3bced26d6096badfa5a2/orig",
    isNew: false
  }
];

let activeCategory = 'all';

// ГЕНЕРАЦИЯ КАРТОЧКИ КНИГИ
function createBookCard(book) {
  return `
    <div class="book-card">
      <div>
        <div class="book-cover-wrap">
          <img
            src="${book.cover}"
            alt="${book.title}"
            class="book-cover-img"
            loading="lazy"
            onerror="this.onerror=null; this.src='https://unsplash.com';"
          >
        </div>
        <div class="book-title">${book.title}</div>
        <div class="book-author">${book.author}</div>
        <div class="book-meta">${book.genre} • ${book.year}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="openModal('Бронирование издания', 'Книга «${book.title}» (${book.author}) будет отложена для вас на абонементе на 3 дня.')">Забронировать</button>
    </div>
  `;
}

// ВЫВОД НОВИНОК НА ГЛАВНОЙ
function renderHomeBooks() {
  const container = document.getElementById('home-books-grid');
  const newBooks = BOOKS.filter(b => b.isNew).slice(0, 6);
  container.innerHTML = newBooks.map(createBookCard).join('');
}

// ВЫВОД И ФИЛЬТРАЦИЯ КАТАЛОГА
function renderCatalog() {
  const search = document.getElementById('catalog-search-input').value.toLowerCase();
  const genre = document.getElementById('catalog-genre-select').value;
  const fundSelect = document.getElementById('catalog-fund-select').value;

  const filtered = BOOKS.filter(b => {
    const matchTab = activeCategory === 'all' || b.fund === activeCategory;
    const matchFund = fundSelect === 'all' || b.fund === fundSelect;
    const matchGenre = genre === 'all' || b.genre === genre;
    const matchText = b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search);
    return matchTab && matchFund && matchGenre && matchText;
  });

  const groups = [
    { key: 'fiction', title: 'Каталог художественной литературы', badge: 'Фонд №1' },
    { key: 'science', title: 'Каталог научно-популярных и учебных изданий', badge: 'Фонд №2' },
    { key: 'periodicals', title: 'Каталог периодических изданий (журналы и газеты)', badge: 'Фонд №3' }
  ];

  const container = document.getElementById('catalog-sections-container');
  let html = '';

  groups.forEach(g => {
    const items = filtered.filter(b => b.fund === g.key);
    if (items.length > 0) {
      html += `
        <div class="card">
          <div class="section-header">
            <h3 class="section-title">${g.title}</h3>
            <span class="tag-pill">${g.badge}</span>
          </div>
          <div class="books-grid">
            ${items.map(createBookCard).join('')}
          </div>
        </div>
      `;
    }
  });

  container.innerHTML = html || `<div class="card"><p style="font-size:14px; color:var(--text-muted);">По вашему запросу ничего не найдено.</p></div>`;
}

// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
function navigate(pageId) {
  document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');

  document.querySelectorAll('#main-nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });

  const eventPages = ['about', 'services', 'readers', 'contacts'];
  document.getElementById('hero-catalog').style.display = eventPages.includes(pageId) ? 'none' : 'flex';
  document.getElementById('hero-event').style.display = eventPages.includes(pageId) ? 'flex' : 'none';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('#main-nav a').forEach(link => {
  link.addEventListener('click', () => navigate(link.dataset.page));
});

// ВКЛАДКИ В КАТАЛОГЕ
document.querySelectorAll('#catalog-tabs .filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#catalog-tabs .filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.dataset.cat;
    renderCatalog();
  });
});

// ПОИСК ИЗ САЙДБАРА
function quickSearch() {
  const query = document.getElementById('sidebar-search').value;
  document.getElementById('catalog-search-input').value = query;
  navigate('catalog');
  renderCatalog();
}

// ОПРОС ЧИТАТЕЛЕЙ
function submitPoll(e) {
  e.preventDefault();
  const selected = document.querySelector('input[name="book_poll"]:checked').value;
  const res = document.getElementById('poll-result');
  res.style.display = 'block';
  res.textContent = `Спасибо! Ваш голос за «${selected}» учтён.`;
}

// МОДАЛЬНОЕ ОКНО
function openModal(title, desc) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  document.getElementById('modal-backdrop').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
}

// ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
renderHomeBooks();
renderCatalog();
