import { watchlistApi } from "../api/watchlistApi";

export const watchlistService = {
  async getWatchlist(userId) {
    const { data } = await watchlistApi.getWatchlist(userId);
    return data;
  },

  async addToWatchlist(userId, movieId) {
    const { data } = await watchlistApi.addToWatchlist(userId, movieId);
    return data;
  },

  async removeFromWatchlist(userId, movieId) {
    const { data } = await watchlistApi.removeFromWatchlist(userId, movieId);
    return data;
  },
};
