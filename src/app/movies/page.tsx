'use client'

import React, { useEffect, useState } from 'react'
import {Container,Grid,Typography,CircularProgress,Box,} from '@mui/material'
import MovieCard from '../../components/MovieCard'
import MovieDetailsDialog from '../../components/MovieDetailsDialog'
import { MovieType } from '../../app/types/types'

const MoviesPage = () => {

    const [movies, setMovies] = useState<MovieType[]>([])
    const [selectedMovie, setSelectedMovie] = useState<MovieType | null>(null)
    const [loading, setLoading] = useState(true)

    const fetchMovies = async () => {
        try {
                const response = await fetch('https://api.potterdb.com/v1/movies')
                const data = await response.json()

                const movieDetails: MovieType[] = data.data.map(
                    (movie: any) => ({
                        name: movie.attributes.title ,
                        budget: movie.attributes.budget ,
                        box_office: movie.attributes.box_office,
                        release_date: movie.attributes.release_date,
                        summary:movie.attributes.summary,
                        poster: movie.attributes.poster,
                        trailer: movie.attributes.trailer,
                        directors: movie.attributes.directors,
                        producers:movie.attributes.producers,
                    })
                )
                setMovies(movieDetails)
            } catch (error) {
                console.error('Error fetching movies:', error)
            } 
        setLoading(false)
    }

    useEffect(() => {
        fetchMovies()
    }, [])

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h3" align="center" gutterBottom>
                Harry Potter Movies
            </Typography>

            {loading ? (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mt: 4,
                    }}
                >
                    <CircularProgress />
                </Box>
            ) : (
                <Grid container spacing={4}>
                    {movies.map((movie, index) => (
                        <Grid
                            key={index}
                            size={{ xs: 12, sm: 6, md: 4 }}
                        >
                            <MovieCard
                                movie={movie}
                                onClick={() =>
                                    setSelectedMovie(movie)
                                }
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            <MovieDetailsDialog
                movie={selectedMovie}
                open={!!selectedMovie}
                onClose={() => setSelectedMovie(null)}
            />
        </Container>
    )
}

export default MoviesPage