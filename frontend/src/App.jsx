import React, { useState, useEffect, useContext } from 'react';
import Login from './components/Auth/Login';
import EmployeeDashboard from './components/Auth/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Auth/Dashboard/AdminDashboard';
import { AuthContext } from './context/AuthProvider';

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData = useContext(AuthContext);

  console.log(authData?.employees); // optional log

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const userData =JSON.parse(loggedInUser)
      setUser(userData.role);
      setLoggedInUserData(userData.data)
    }
  } , []);

  const handleLogin = (email, password) => {
    if (authData) {
      const admin = authData.admin.find(
        (e) => email === e.email && e.password === password
      );
      if (admin) {
        setUser('admin');
        setLoggedInUserData(admin);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
        return;
      }

      const employee = authData.employees.find(
        (e) => email === e.email && e.password === password
      );
      if (employee) {
        setUser('employees');
        setLoggedInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employees'   , data: employee }));
        return;
      }

      alert('Invalid credential');
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : null}
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : (user === 'employees' ? <EmployeeDashboard changeUser={setUser}  data={loggedInUserData}/> : null)}
    
    </>
  );
};

export default App;
