let data = JSON.parse(localStorage.getItem('data')) || [];

const form = document.getElementById('dataForm');
const list = document.getElementById('list');
const filter = document.getElementById('filter');
const stats = document.getElementById('stats');

const title = document.getElementById('title');
const author = document.getElementById('author');
const category = document.getElementById('category');
const pages = document.getElementById('pages');

function save() {
  localStorage.setItem('data', JSON.stringify(data));
}

function render() {
  const selected = filter.value;

  let filtered = data.filter(item => selected === 'all' || item.category === selected);

  list.innerHTML = filtered.map(({id, title, author, category, pages, fav}) => `
    <div class="item">
      <div>
        <div class="${fav ? 'fav' : ''}">${title} - ${author}</div>
        <small>${category} | ${pages}</small>
      </div>
      <div>
        <button onclick="toggleFav('${id}')">⭐</button>
        <button onclick="deleteItem('${id}')">Slett</button>
      </div>
    </div>
  `).join('');

  updateStats();
  updateFilterOptions();
}

function addItem(e) {
  e.preventDefault();

  const newItem = {
    id: crypto.randomUUID(),
    title: title.value,
    author: author.value,
    category: category.value,
    pages: Number(pages.value),
    fav: false
  };

  data.push(newItem);
  save();
  render();
  form.reset();
}

function deleteItem(id) {
  data = data.filter(item => item.id !== id);
  save();
  render();
}

function toggleFav(id) {
  data = data.map(item => item.id === id ? {...item, fav: !item.fav} : item);
  save();
  render();
}

function clearAll() {
  data = [];
  save();
  render();
}

function sortData(type) {
  data.sort((a,b) => type === 'asc'
    ? a.title.localeCompare(b.title)
    : b.title.localeCompare(a.title)
  );
  save();
  render();
}

function updateFilterOptions() {
  const categories = [...new Set(data.map(item => item.category))];

  filter.innerHTML = `<option value="all">Alle</option>` +
    categories.map(c => `<option value="${c}">${c}</option>`).join('');
}

function updateStats() {
  const total = data.length;
  const totalPages = data.reduce((sum, item) => sum + item.pages, 0);
  const favCount = data.filter(item => item.fav).length;

  stats.innerHTML = `
    <p>Total elementer: ${total}</p>
    <p>Total sum: ${totalPages}</p>
    <p>Favoritter: ${favCount}</p>
  `;
}

form.addEventListener('submit', addItem);
filter.addEventListener('change', render);

// buttons

const sortAsc = document.getElementById('sortAsc');
const sortDesc = document.getElementById('sortDesc');
const clearBtn = document.getElementById('clearAll');

sortAsc.addEventListener('click', () => sortData('asc'));
sortDesc.addEventListener('click', () => sortData('desc'));
clearBtn.addEventListener('click', clearAll);

render();
