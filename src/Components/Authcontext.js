import React, { createContext, useState } from 'react';


export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState(''); 
  const [userPass, setUserPass] = useState(''); 
 
  const login = (name,pass) => {
    console.log(name);
    setUserName(name);
    setUserPass(pass)
    setIsAuthenticated(true);
  };

  const signup = (username, password) => {
    console.log('User signed up:', { username, password });
    setUserName(username);   // ✅ Save username
    setUserPass(password);   // ✅ Save password
};

  // const logout = () => {
  //   setUserName('');
  //   setUserPass('')
  //   setIsAuthenticated(false);
  // };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userName, userPass,login,signup}}>
      {children}
    </AuthContext.Provider>
  );
}