import './stylesheets/Register.css'

function Register () {

    const p1Header = "< < < Register for Games on Demand Now! > > >"

    return (
        <>
            <title>Register | Games on Demand</title>

            <div className='signup-container'>
                <h1 className='header'>{p1Header}</h1>
                <p className='subheader'>To register for Games on Demand, add in the following information below!</p>
                <hr/>
                <div className='main-fourm'>

                    <div className='email-container-1'>
                        <label>
                            Email Address: 
                            <input className='email-input-1' type='email'/>
                        </label>
                    </div>

                    <div className='email-container-2'>
                        <label>
                            Re-enter Email Address: 
                            <input className='email-input-2' type='email'/>
                        </label>
                    </div>
                    
                    <hr/>

                    <div className='user-container'>
                        <label>
                            Username: 
                            <input className='user-input'/>
                        </label>
                    </div>

                    <div className='pass-container-1'>
                        <label>
                            Password: 
                            <input className='pass-input-1' type="password"/>
                        </label>
                    </div>
                    
                    <div className='pass-container-2'>
                        <label>
                            Re-enter Password: 
                            <input className='pass-input-2' type="password"/>
                        </label>
                    </div>

                    <hr/>
                </div>
            </div>
        </>
    );
}

export default Register;