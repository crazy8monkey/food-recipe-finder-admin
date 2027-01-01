import { accountRepository } from "../../repositories";
import { useGetAccountList } from "../../domain/use-case/use-get-account-list";
import { Account } from "../../domain/model/account";
import { Link } from "react-router-dom";
import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import PaginationContainer from "../components/pagination-container";


const AccountsList = () => {
    const accountList = useGetAccountList(accountRepository);

    const columns = [  
        { key: "first_name", label: "First Name" },
        { key: "last_name", label: "Last Name" },
        { key: "email", label: "Email" },
        {
            key: "id",
            label: "View",
            render: (row: Account) => (
                <Link to={`/accounts/${row.user_id}`}>
                    View
                </Link>
            ),
        },
        {
            key: "remove",
            label: "Remove",
            // TODO: removing accounts isn't implemented yet
            render: () => (
                <IconButton color="error" aria-label="Remove account">
                    <DeleteIcon />
                </IconButton>
            ),
        },
    ];
    
    return (
        <PaginationContainer queryResult={accountList} columns={columns} rowKey="user_id" />
    )
}

export default AccountsList;
