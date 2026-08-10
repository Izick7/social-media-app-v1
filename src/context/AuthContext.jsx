import { createContext, useState } from "react";
import { users } from "../data/mockUsers.js";

const AuthContext = createContext();

function AuthProvider ({children}){
  const [currentUser, setCurrentUser] = useState(null);

  function login(email, password){

    // LOOPING TO FIND CHECK IF USERS CREDENTIALS MATC

    const foundUser = users.find(user => user.email === email && user.password === password)


    if(foundUser){
      setCurrentUser(foundUser)
     return true
    }

    else{
      setCurrentUser(null)
       return "FAILURE"
    }

  }

  function logout(){

    setCurrentUser(null);
  }

  return(
    <AuthContext.Provider value={{currentUser, login, logout}}>

      {children}

    </AuthContext.Provider>
  )

}

export {AuthContext, AuthProvider}





























