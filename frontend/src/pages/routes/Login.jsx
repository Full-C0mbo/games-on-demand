import { use, useEffect, useState } from 'react';
import './stylesheets/Login.css';
import { StatusCodes } from 'http-status-codes';
import { useNavigate } from 'react-router-dom';
import baseAPI from '../../assets/components/ApiConfig';
import { getAuth } from '../../assets/components/AuthConfig';

function Login () {


    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');

    const [invalid, setInvalid] = useState(false);
    const [invalidTxt, setInvalidTxt] = useState("Invalid Username or Password!"); // The text in the useState changes depending on what flagged the input as "invalid"

    const nav = useNavigate();
    const {token, login} = getAuth();

    useEffect(() => {
        if (token) {
            nav("/profile");
        }
    }, [token, nav]);

    // TODO: Add code to display message on the webpage for errors.
    const grantUserAccess = () => {

        if (user.length === 0) { // The username field was left blank.
            
            setInvalidTxt("The username can't be blank!");
            setInvalid(true);
            return;
        }

        if (pwd.length === 0) { // User inputted something in the username field, but password is blank.
            setInvalidTxt("The password can't be blank!");
            setInvalid(true);
            return;
        }

        // Sends a request to authenticate the user based on the entered credentials after all above checks have passed
        fetch(`${baseAPI()}/api/getAccess`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({user, pwd})
        })
        .then(response => {
            if (response.status === StatusCodes.UNAUTHORIZED) { // User has entered an invalid username or password
                setInvalid(true);
                setInvalidTxt("Invalid Username or Password!");
                return;
            } else if (response.status === StatusCodes.CREATED) { // Valid info entered
                setInvalid(false);
                return response.text(); 
            } else {                                            // Catches other errors
                setInvalid(true);
                setInvalidTxt("An error occurred with logging in! Please try again later.");
                return;
            }
        })
        .then(data => {
            login(data);              // Store the session token
            nav("/");                 // Trigger redirect
            return;
        })
        .catch(error => console.error(error));
    }

    if (token) {
        return(
            <>
                <h1>Loading...</h1>
            </>
        )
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

                    {/* Typically empty, but will display text when attempting to confirm with invalid credentials using the useState specified. */}
                    <label className='errors'>{`${!invalid ? "" : invalidTxt}`}</label>
                    
                    <button className='confirm-btn' onClick={grantUserAccess}>Confirm</button> {/* Login once correct information is entered */}
                    <a className='forgot-password'>Forgot your password?</a> {/* Links to a password recovery page. */}
                </div>
            </div>
        </>
    );
}

export default Login;