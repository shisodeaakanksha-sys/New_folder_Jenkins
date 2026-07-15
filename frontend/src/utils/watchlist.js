import { storage } from "./storage";

const KEY = "watchlist";

export function getWatchlist(){

    return storage.get(KEY);

}

export function addWatchlist(movie){

    const list = getWatchlist();

    list.push(movie);

    storage.set(KEY,list);

}

export function removeWatchlist(id){

    const list = getWatchlist().filter(
        movie=>movie.id!==id
    );

    storage.set(KEY,list);

}
