export function renderMovies(movies, tbody) {
  tbody.innerHTML = '';
  for (const m of movies) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.id}</td>
      <td>${m.title}</td>
      <td>${m.year}</td>
      <td>${m.genre}</td>
      <td>${m.rating}</td>
      <td><button data-id="${m.id}" class="delete-btn">Удалить</button></td>
    `;
    tbody.appendChild(tr);
  }
}