export function getBaseUrl() {
  return localStorage.getItem('serverUrl') || 'http://localhost:8000';
}

export function setBaseUrl(url) {
  localStorage.setItem('serverUrl', url);
}

export async function fetchMovies({ genre, minRating } = {}) {
  const params = new URLSearchParams();
  if (genre) params.append('genre', genre);
  if (minRating) params.append('min_rating', minRating);
  const url = `${getBaseUrl()}/movies/${params.toString() ? '?' + params.toString() : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}

export async function addMovie(movie) {
  const res = await fetch(`${getBaseUrl()}/movies/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(movie),
  });
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}

export async function deleteMovie(id) {
  const res = await fetch(`${getBaseUrl()}/movies/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}