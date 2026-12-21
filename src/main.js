import { addMovie, deleteMovie, fetchMovies, getBaseUrl, setBaseUrl } from './api.js'
import { renderMovies } from './ui.js'

const serverInput = document.getElementById('server-url');
const saveBtn = document.getElementById('save-url');
const status = document.getElementById('status');
const form = document.getElementById('add-movie-form');
const tbody = document.getElementById('movies-body');
const filterGenre = document.getElementById('filter-genre');
const filterRating = document.getElementById('filter-rating');
const applyFilters = document.getElementById('apply-filters');

serverInput.value = getBaseUrl();

saveBtn.onclick = () => {
  setBaseUrl(serverInput.value.trim());
  status.textContent = 'Адрес сохранён';
  loadMovies();
};

async function loadMovies() {
  try {
    const movies = await fetchMovies({
      genre: filterGenre.value || undefined,
      minRating: filterRating.value || undefined,
    });
    renderMovies(movies, tbody);
    status.textContent = '';
  } catch (e) {
    status.textContent = `Ошибка: ${e.message}`;
  }
}

form.onsubmit = async (e) => {
  e.preventDefault();
  try {
    await addMovie({
      id: 0,
      title: document.getElementById('title').value,
      year: Number(document.getElementById('year').value),
      genre: document.getElementById('genre').value,
      rating: Number(document.getElementById('rating').value),
    });
    form.reset();
    await loadMovies();
  } catch (e) {
    status.textContent = `Ошибка: ${e.message}`;
  }
};

applyFilters.onclick = loadMovies;

tbody.onclick = async (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    try {
      await deleteMovie(id);
      await loadMovies();
    } catch (err) {
      status.textContent = `Ошибка: ${err.message}`;
    }
  }
};

loadMovies();