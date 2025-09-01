import React from 'react';
import { Typography } from '@mui/material';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <Typography variant="h3">Página Inicial</Typography>
            <Typography variant="body1">Bem-vindo à página inicial!</Typography>
        </div>
    );
};

export default Home;