import React from 'react';
import { useParams } from 'react-router-dom';
import {Box, Typography} from '@mui/material';
import UserEdit from '../components/UserEdit/UserEdit';

const UpdateUser = ({ users }) => {
    const { id } = useParams();

    return (
        <Box marginTop={10}>
            <Typography variant="h3">Edição de Usuários</Typography>
            <UserEdit users={users} />
        </Box>
    );
};

export default UpdateUser;