
const movies = [
  {
    title: "The Dark Knight",
    genre: "Action",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Inception",
    genre: "Sci-Fi",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
  },
  {
    title: "Interstellar",
    genre: "Adventure",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    title: "The Matrix",
    genre: "Sci-Fi",
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
  },
  {
    title: "Avengers: Endgame",
    genre: "Action",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
  },
  {
    title: "Joker",
    genre: "Drama",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  }
];

const movieGrid = document.getElementById("movieGrid");
const search = document.getElementById("search");

function displayMovies(list) {
  movieGrid.innerHTML = "";

  list.forEach(movie => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const img = document.createElement("img");
    img.src = movie.image;
    img.alt = movie.title;
    img.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const genre = document.createElement("p");
    genre.textContent = movie.genre;

    card.append(img, title, genre);
    movieGrid.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();

  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query) ||
    movie.genre.toLowerCase().includes(query)
  );

  displayMovies(filtered);
});

displayMovies(movies);
