import api from "./axios";

export const watchlistApi = {
  getWatchlist: (userId) =>
    api.get(`/watchlist/${userId}`),

  addToWatchlist: (userId, movieId) =>
    api.post(`/watchlist/${userId}/${movieId}`),

  removeFromWatchlist: (userId, movieId) =>
    api.delete(`/watchlist/${userId}/${movieId}`),
};
