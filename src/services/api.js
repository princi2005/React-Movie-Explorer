const BASE_URL = "https://api.tvmaze.com";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/shows`);
  const data = await response.json();
  return data.slice(0, 20).map((show) => ({
    id: show.id,
    title: show.name,
    release_date: show.premiered || "",
    poster_path: null,
    url: show.image?.medium || "",
  }));
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.map((item) => ({
    id: item.show.id,
    title: item.show.name,
    release_date: item.show.premiered || "",
    poster_path: null,
    url: item.show.image?.medium || "",
  }));
};