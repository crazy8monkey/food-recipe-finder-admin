import React from 'react';
import './styles.scss';
import { Box } from '@mui/material';


interface AddButtonProperties {
    text: string;
    onClick:() => void;
}

const AddButton = (props: AddButtonProperties) => {
    const { text, onClick} = props;
    return (
        <Box onClick={onClick} className="addItemBtn">{text}</Box>
    )
}

export default AddButton;