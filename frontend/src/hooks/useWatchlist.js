import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { watchlistService } from "../services/watchlistService";

export function useWatchlist(userId) {
  return useQuery({
    queryKey: ["watchlist", userId],
    queryFn: () => watchlistService.getWatchlist(userId),
    enabled: !!userId,
  });
}

export function useAddToWatchlist(userId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (movieId) =>
      watchlistService.addToWatchlist(userId, movieId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["watchlist", userId],
      });
    },
  });
}

export function useRemoveFromWatchlist(userId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (movieId) =>
      watchlistService.removeFromWatchlist(userId, movieId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["watchlist", userId],
      });
    },
  });
}
