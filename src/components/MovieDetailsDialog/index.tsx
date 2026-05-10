'use client'

import React from 'react'
import {Dialog,DialogTitle, DialogContent,Typography, Button,Box,} from '@mui/material'
import { MovieType } from '../../app/types/types'
import CloseIcon from '@mui/icons-material/Close';

type MovieDetailsDialogProps = {
    movie: MovieType | null
    open: boolean
    onClose: () => void
}

const MovieDetailsDialog = ({movie, open, onClose }: MovieDetailsDialogProps) => {

    if (!movie) return null

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignSelf: 'end',
                }}
            >
                <Button
                    onClick={onClose}
                    color="primary"
                    variant="outlined"
                >
                    <CloseIcon/>
                </Button>
            </DialogTitle>

            <DialogContent>
                {movie.poster && (
                    <Box
                        component="img"
                        src={movie.poster}
                        alt={movie.name}
                        sx={{
                            width: '100%',
                            maxHeight: 500,
                            objectFit: 'contain',
                            mb: 3,
                        }}
                    />
                )}
                
                <Typography >
                    <strong>Summary:</strong> {movie.summary}
                </Typography>

                <Typography >
                    <strong>Budget:</strong> {movie.budget}
                </Typography>

                <Typography >
                    <strong>Box Office:</strong> {movie.box_office}
                </Typography>

                <Typography >
                    <strong>Release Date:</strong> {movie.release_date}
                </Typography>

                <Typography >
                    <strong>Directors:</strong>{' '}
                    {movie.directors.length > 0
                        ? movie.directors.join(', ')
                        : 'N/A'}
                </Typography>
                <Typography >
                    <strong>Producers:</strong>{' '}
                    {movie.producers.length > 0
                        ? movie.producers.join(', ')
                        : 'N/A'}
                </Typography>

                {movie.trailer && (
                    <Button
                        color="primary"
                        href={movie.trailer}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Watch Trailer
                    </Button>
                )}
            </DialogContent>
        </Dialog>
    )
}

export default MovieDetailsDialog