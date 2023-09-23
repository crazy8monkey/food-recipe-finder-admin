import Box from '@mui/material/Box';

import './add-button.component.styles.scss';

const AddButton = ({text, onClick}) => {
    return (
        <Box onClick={onClick} className="addItemBtn">{text}</Box>
    )
}

export default AddButton;