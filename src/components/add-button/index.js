import './styles.scss';
import Box from '@mui/material/Box';

const AddButton = ({text, onClick}) => {
    return (
        <Box onClick={onClick} className="addItemBtn">{text}</Box>
    )
}

export default AddButton;