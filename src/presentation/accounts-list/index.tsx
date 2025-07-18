import { useContext, useMemo, useState } from "react";
import AccountAdapter from "../../domain/adapter/account-adapter";
import AccountClient from "../../api/account-client";
import { useGetAccountList } from "../../domain/use-case/use-get-account-list";
import { SnackBarContext } from "../../context/snackbar";
import PaginationContainer from "../components/pagination-container";
import { Account } from "../../domain/model/account";


const AccountsList = () => {

    const { setMessage } = useContext(SnackBarContext)

    const categoryAdapter = useMemo(() => {
        return new AccountAdapter(new AccountClient());
    }, [])

    const accountList = useGetAccountList(categoryAdapter);
    
    return (
        <PaginationContainer<Account> 
            headers={["First Name", "Last Name", "Email"]}
            columns={["first_name", "last_name", "email"]} 
            queryResult={accountList}
        />
    )
}

export default AccountsList;