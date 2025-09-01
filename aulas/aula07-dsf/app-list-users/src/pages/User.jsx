import React from 'react';
import {Box, Typography} from '@mui/material';
import UserListItem from '../components/ListUser/ListUser';

const User = () => {
    return (
        <Box marginTop={8}>
            <Typography variant="h3">Usuários</Typography>
            <UserListItem/>
        </Box>
    );
};

export default User;
