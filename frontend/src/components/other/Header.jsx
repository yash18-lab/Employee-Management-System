import React from 'react'

const Header = (props) => {

  const logOutUser = () => {
    localStorage.setItem('loggedInUser','');
    // window.location.reload(); // Reload the page to reflect the logout
    props.changeUser(''); // Reset user state in parent component
  }
 
  
  return (
    <div className='flex items-end justify-between'>
       <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>{props?.data?.firstName || 'Employee'}👋</span></h1>
       <button onClick={logOutUser} className='rounded-sm bg-red-600 text-lg font-medium text-white py-3 px-2'>Log Out</button>
    </div>
  )
}

export default Header
