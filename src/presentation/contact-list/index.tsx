import React, { useCallback, useMemo } from 'react';
import { Link } from "react-router-dom";
import {
    IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import ContactAdapter from '../../domain/adapter/contact-adapter';
import ContactClient from '../../api/contact-client';
import { useGetContactList } from '../../domain/use-case/use-get-contact-list';
import { Contact } from '../../domain/model/contact';
import PaginationContainer from '../components/pagination-container';

const ContactList = () => {

    const contactAdapter = useMemo(() => {
        return new ContactAdapter(new ContactClient());
    }, [])

    const contactList = useGetContactList(contactAdapter)

    const handleRemove = useCallback((id: number) => {
        console.log("Removing user:", id);
        // Place your mutation or state update here
    }, []);

    const columns = [  
        { 
            key: "full_name", 
            label: "Name",
            render: (row: Contact) => (
                <Link to={`/contacts/${row.id}`}>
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
            render: (row: Contact) => (
                <IconButton color="error" onClick={() => handleRemove(row.id)}>
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];

    return (
        <div>fdafdas</div>
        // <PaginationContainer queryResult={contactList} columns={columns} />
    )
}

export default ContactList;