import React, { useState , useEffect ,createContext  } from 'react'
import {  getLocalStorage , setLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext();

const AuthProvider = ({children}) => {
// localStorage.clear(); // Clear localStorage for fresh start

const [userData, setUserData] = useState({ employees: [], admin: [] });

useEffect(() => {
    // Only set data once if not already present
    const employeesInStorage = localStorage.getItem('employees');
    const adminInStorage = localStorage.getItem('admin');

    if (!employeesInStorage || !adminInStorage) {
      setLocalStorage(); // Populate only if not present
    }

    // Retrieve data from localStorage upper step optional
    const { employees, admin } = getLocalStorage();

    //  Store both employee and admin data in state
    setUserData({ employees, admin });
}, []);


return (
    
<AuthContext.Provider value={userData}>
{children}
</AuthContext.Provider>

);
};

export default AuthProvider;
