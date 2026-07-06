import { create } from 'zustand'

const useMovieStore = create((set)=> ({
    moviesData : [],
    setMoviesData : (moviesData) => set({moviesData})
}))