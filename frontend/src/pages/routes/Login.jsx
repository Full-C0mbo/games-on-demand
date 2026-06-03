import { use, useState } from 'react';
import './stylesheets/Login.css'

function Login () {


    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');

    // TODO: Add code to display message on the webpage for errors.
    const grantUserAccess = () => {

        if (user.length === 0) { // The username field was left blank.
            
            console.error("The username can't be blank!");
            return;
        }

        if (pwd.length === 0) { // User inputted something in the username field, but password is blank.
            console.error("The password can't be blank!");
            return;
        }

        // Sends a request to authenticate the user based on the entered credentials after all above checks have passed
        fetch(`/api/getAccess`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({user, pwd})
        })
            .then(response => {
                console.log("Status: " + response.status);
                return response.text();
            })
            .then(data => {
                console.log("Response Body: " + data);
                // window.location.replace("/");
            })
            .catch(error => console.error(error));
    }

    return (
        <>
            <title>Login | Games on Demand</title>
            <div className='login-container'> {/* Overarching div, used as basis for styling for the entire login section. */}
                <div className='parent-container'> {/* Creates a small box around the login section within the css. */}

                    {/* Username and password containers apply specific styling to those fields. Same goes for the input variables. */}
                    <div className='username-container'>
                        <label>Username</label>
                        <input className='username-input' value={user} onChange={u => setUser(u.target.value)}/>
                    </div>
                    <div className='password-container'>
                        <label>Password</label>
                        <input className='password-input' type='password' value={pwd} onChange={p => setPwd(p.target.value)}/>
                    </div>

                    <label className='errors'> </label> {/* Typically empty, but will display text when attempting to confirm with invalid credentials. */}
                    
                    <button className='confirm-btn' onClick={grantUserAccess}>Confirm</button> {/* Login once correct information is entered */}
                    <a className='forgot-password'>Forgot your password?</a> {/* Links to a password recovery page. */}
                </div>
            </div>
        </>
    );
}

export default Login;