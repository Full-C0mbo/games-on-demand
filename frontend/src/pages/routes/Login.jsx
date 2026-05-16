import './stylesheets/Login.css'

function Login () {
    return (
        <>
            <title>Login | Games on Demand</title>
            <div className='login-container'>
                <div className='parent-container'>
                    <div className='username-container'>
                        <label>Username</label>
                        <input className='username-input'/>
                    </div>
                    <div className='password-container'>
                        <label>Password</label>
                        <input className='password-input' type='password'/>
                    </div>

                    <label className='errors'> </label>
                    
                    <button className='confirm-btn'>Confirm</button>
                    <a className='forgot-password'>Forgot your password?</a>
                </div>
            </div>
        </>
    );
}

export default Login;