import { storage } from "./storage";

const KEY = "favorites";

export function getFavorites(){

    return storage.get(KEY);

}

export function addFavorite(movie){

    const movies = getFavorites();

    movies.push(movie);

    storage.set(KEY,movies);

}

export function removeFavorite(id){

    const movies = getFavorites().filter(
        movie=>movie.id!==id
    );

    storage.set(KEY,movies);

}
