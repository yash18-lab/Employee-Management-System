import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault() // Prevent page reload on form submission
        // Call the handleLogin function passed as a prop with email and password in app.jsx
        handleLogin(email,password)
        console.log("Email:", email, "Password:", password);
    }

return (
    <div className='flex h-screen w-screen items-center justify-center  '>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form
                onSubmit={(e)=>{
                submitHandler(e)
            }}
                className='flex  flex-col items-center justify-center'>
                <input
                value={email}
                onChange={(e)=> setEmail(e.target.value) }
                required className=' text-black outline-none border-2 border-emerald-600 rounded-full text-xl py-3 px-5' type="email" placeholder='Enter Your Email ' />
                <input
                value={password}
                onChange={(e)=> setPassword(e.target.value)}

                required className=' text-black outline-none border-2 border-emerald-600 rounded-full text-xl py-3 px-5 mt-5' type="password" placeholder='Enter Your Password ' />
                <button className=' text-white  border-none outline-none border-2 bg-emerald-600 rounded-full text-xl py-3 px-5 mt-5'>Login</button>
            </form>

        </div>
    
    </div>
)
}

export default Login
