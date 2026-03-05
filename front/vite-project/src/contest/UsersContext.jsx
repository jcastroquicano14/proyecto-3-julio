

//* 1 el contexto ->

import { createContext, useState} from "react";

export const UsersContext = createContext({
    islogged: "",
    loginUSer: () => {},
})


//* 2 el proveedor del contexto ->

export const UsersProvider = ({children}) => {


    const [islogged, setIslogged] = useState(localStorage.getItem("user"))

    const loginUSer = () => {   
        setIslogged(true)
       
    }

    const value = {
        islogged,
        setIslogged
    }

    return (
        <UsersContext.Provider value= {value}>
            {children}
        </UsersContext.Provider>

    )
}