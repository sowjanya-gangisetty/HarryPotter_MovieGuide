'use client'

import React from 'react'
import { Card, CardContent, CardMedia, Typography } from '@mui/material'
import { MovieType } from '../../app/types/types'

type MovieCardProps = {
    movie: MovieType
    onClick: () => void
}

const MovieCard = ({ movie, onClick }: MovieCardProps) => {
    return (
        <Card
            onClick={onClick}
            sx={{
                cursor: 'pointer',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: '0.3s',
            }}
        >
            {movie.poster && (
                <CardMedia
                    component="img"
                    height="400"
                    image={movie.poster}
                    alt={movie.name}
                />
            )}

            <CardContent>
                <Typography variant="h5" >
                    {movie.name}
                </Typography>

            </CardContent>
        </Card>
    )
}

export default MovieCard