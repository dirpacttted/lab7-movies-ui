# Movie Catalog UI (Лабораторная работа №7)

Веб-интерфейс для сервера каталога фильмов из ЛР6.

## Docker-образ сервера

Сервер из лабораторной работы №6 опубликован в GitHub Container Registry:

`ghcr.io/dirpacttted/lab6-movies/movie-catalog-api:latest`

### Запуск сервера

```bash
docker run -p 8000:8000 ghcr.io/dirpacttted/lab6-movies/movie-catalog-api:latest