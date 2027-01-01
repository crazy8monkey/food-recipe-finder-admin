import { Link } from "react-router-dom";
import {
    IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { contactRepository } from '../../repositories';
import { useGetContactList } from '../../domain/use-case/use-get-contact-list';
import { Contact } from '../../domain/model/contact';
import PaginationContainer from '../components/pagination-container';

const ContactList = () => {
    const contactList = useGetContactList(contactRepository);

    const columns = [  
        { 
            key: "full_name", 
            label: "Name",
            render: (row: Contact) => (
                <Link to={`/contacts/${row.contact_id}`}>
                    {row.first_name} {row.last_name}  
                </Link>
            ),
        },
        {
            key: "date_submission",
            label: "Date Submitted"

        },
        { 
            key: "remove", 
            label: "",
            // TODO: removing contacts isn't implemented yet
            render: () => (
                <IconButton color="error" aria-label="Remove contact">
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <PaginationContainer 
            queryResult={contactList} 
            columns={columns} 
            rowKey="contact_id"
        />
    )
}

export default ContactList;
