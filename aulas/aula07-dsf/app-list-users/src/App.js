import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {  Container } from '@mui/material';

import Home from './pages/Home';
import User from "./pages/User";
import UpdateUser from "./pages/UpdateUser";
import Navigation from './components/NavBar/Navigation';


const App = () => {
    return (
        <Router>
            <div>
                <Navigation />
                <Container maxWidth="md">
                    <Routes>
                        <Route path="/usuario" element={<User />} />
                        <Route path="/" element={<Home />} />
                        <Route path='/usuario/editar/:id' element={<UpdateUser/>}/>
                    </Routes>
                </Container>
            </div>
        </Router>
    );
};

export default App;