import { beforeEach, describe, expect, it, vi } from 'vitest'
import { addMovie, deleteMovie, fetchMovies, getBaseUrl, setBaseUrl } from './api.js'

beforeEach(() => {
  localStorage.clear();
  global.fetch = vi.fn();
});

describe('api', () => {
  it('getBaseUrl default', () => {
    expect(getBaseUrl()).toBe('http://localhost:8000');
  });

  it('setBaseUrl saves', () => {
    setBaseUrl('http://example.com');
    expect(getBaseUrl()).toBe('http://example.com');
  });

  it('fetchMovies calls fetch with params', async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => [] });
    await fetchMovies({ genre: 'Sci-Fi', minRating: 8 });
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:8000/movies/?genre=Sci-Fi&min_rating=8');
  });

  it('addMovie posts json', async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 1 }) });
    const movie = { id: 0, title: 'Test', year: 2020, genre: 'Drama', rating: 7 };
    await addMovie(movie);
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:8000/movies/', expect.objectContaining({ method: 'POST' }));
  });

  it('deleteMovie deletes', async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ message: 'ok' }) });
    await deleteMovie(1);
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:8000/movies/1', { method: 'DELETE' });
  });
});