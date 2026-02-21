import { useState } from 'react';

const LoginForm = () => {
    const[isLoginMode,  setIsLoginMode] = useState(true);

    return(
    <>
    <div className='w-90 h-140 bg-white p-4 rounded-lg shadow-lg'>
       <div className="flex justify-center mb-4" > 
        <h2 className= 'text-3xl font-bold text-center'>{isLoginMode ? 'Login' : 'SignUp'}</h2>
       </div>
       <div className='relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden'>
        <button className={`w-1/2 text-lg font-medium transition-all   z-10 ${isLoginMode ? "text-white" : 'text-black'}`} onClick={() => setIsLoginMode(true)}>Login</button>
        <button className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-blue-400" : "text-black"}`}  onClick={() => setIsLoginMode(false)}>SignUp</button>
       <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-blue-700 to-cyan-600 ${isLoginMode ? 'left-0' : 'left-1/2'}`}></div>
       </div>

       <form className='space-y-4'>
         {!isLoginMode && (
            <input type='text' placeholder='Name' required className='w-full p-3 border-3 rounded-xl border-gray-400 outline-none focus:border-cyan-500 placeholder-gray-400' />
            )}

        <input type='email' placeholder='Email Address' required  className='w-full p-3 border-3 rounded-xl border-gray-400 outline-none focus:border-cyan-500 placeholder-gray-400' />
        <input type='password' placeholder='Password' required className='w-full p-3 border-3 rounded-xl border-gray-400 outline-none focus:border-cyan-500 placeholder-gray-400'  />

            {!isLoginMode && (
                <input type='password' placeholder='Confirm Password' required  className='w-full p-3 border-3 rounded-xl border-gray-400 outline-none focus:border-cyan-500 placeholder-gray-400' />
            )}

             {isLoginMode && (
       <div className='text-right'>
        <p className='font-semibold text-cyan-600 hover:underline '>Forget Password</p>
       </div>
       )}

        
       <button className='w-full p-3 bg-gradient-to-r from-blue-700 to-cyan-600 text-white text-xl rounded-xl hover:opacity-90 transition' >
        {isLoginMode ? 'Login' : 'SignUp'}
       </button>

       <p className='text-center text-gray-600'>
        {isLoginMode ? 'Dont have an account' : 'Already have account'}
        <a href='#' className='font-bold text-l' onClick={(e) => setIsLoginMode(false)}> {isLoginMode ? 'SignUp' : 'Login'}</a>
       </p>

       </form>
       </div>
       </>
    )
}

export default LoginForm;
