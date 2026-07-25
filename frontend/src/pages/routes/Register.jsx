import React, { use, useState, useEffect } from 'react';
import './stylesheets/Register.css'
import { useNavigate } from 'react-router-dom';
import baseAPI from '../../assets/components/ApiConfig';
import { getAuth } from '../../assets/components/AuthConfig';

function Register () {

    {/* ---------------------------------------------------------------- ON LOAD USE EFFECT INITIALIZATION ---------------------------------------------------------------- 
        
                                    Creates a useEffect that is designed to initialize the necessary resources at the page's start. 
    */}

    useEffect(() =>  { // Used to run a specific function once the page has been rendered to the screen
        console.log("Page load successful.");

        fetch(`${baseAPI()}/api/regsConnInit`, { // Initialize the initial connection for the backend's database
            method: 'POST'
        })
        .catch(error => console.error(error));
    }, []); // Use the empty array to make sure useEffect runs once and only once

    {/* ------------------------------------------------------------------ VARIABLE & USE STATES SETUP ------------------------------------------------------------------ 
        
                                    Setting up variables and useState's to be used in place of getting elements from the documents
    */}

    const [emailActv, setEmailActv] = useState([false, false]); // useState for if the email fields have been interacted with.
    const [userActv, setUserActv] = useState(false);            // useState for if the username field has been interacted with.
    const [pwdActv, setPwdActv] = useState([false, false]);     // useState for if the password fields have been interacted with.

    const [email, setEmail] = useState(["", ""]);               // useState setup for email. Initializes a state for both email fields in the webpage.
    const [user, setUser] = useState("");                       // useState setup for username.
    const [password, setPassword] = useState(["", ""]);         // useState setup for password. Initializes a state for both password fields in the webpage.
    const [questions, setQuestions] = useState(["", "", ""]);   // useState setup for security questions. Allows a use state to be updated for the three dropdown menus.
    const [answers, setAnswers] = useState(["", "", ""]);       // useState setup for security answers. Allows a use state for each of the answer fields in the webpage.
    const [pwdReq, setPwdReq] = useState([                      // useState setup for password requirements. Each requirement will indicate whether it has been met or not.
                                false, false, false, false, false]);

    const [emailErr, setEmailErr] = useState([false, false]);   // useState for determining if there is an error in the email fields.
    const [userErr, setUserErr] = useState(false);              // useState for determining if there is an error in the username field.
    const [pwdErr, setPwdErr] = useState(false);                // useState for determining if there is an error in the re-entering password field.

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;               // Used to test for valid emails

    const nav = useNavigate();
    const {token, login} = getAuth();

    {/* ------------------------------------------------------------------ USE EFFECTS SETUP ------------------------------------------------------------------ 
        
                                    Setting up useEffect's that will be used in correspondence to an update made to a useState.
    */}

    useEffect(() => {                                           // Navigates away from this page if a session token is present
        if (token) {
            nav("/profile");
        }
    }, [token, nav]);

    // Email Checker useEffect - On first email field state change, check through each condition and determine if there is a problem with the user's email or not.
    useEffect(() => {
        if (!emailActv[0]) {                                    // Prevents the useEffect from running until the user interacts with the specified field
            return;
        }

        if (email[0].length <= 0) {                             // The first email field is empty
            setEmailErr(old => [true, old[1]]);
        } else if (!pattern.test(email[0])) {                   // The first email field does not match standard email formatting
            setEmailErr(old => [true, old[1]]);
        } else {                                                // No problems currently, allow a call to the database for the final check
            fetch(`${baseAPI()}/api/emailAvailability`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({email: email[0]})
            })
            .then(response => response.json())
            .then(data => {
                if (!data.emailInUse) {
                    setEmailErr(old => [false, old[1]]);    // The email is available and the user can signup with it
                } else {
                    setEmailErr(old => [true, old[1]]);     // The email is currently in use
                }
            })
            .catch(error => {
                console.error(error);
                setEmailErr(old => [true, old[1]]);         // There was an error with checking the database, label as an error to prevent signup
            });
        }
    }, [email[0]]);

    // Email Comparison useEffect - On second email field state change, it makes sure that the email in the confirmation field matches the email in the field above it.
    useEffect(() => {
        if(!emailActv[1]) {                                     // Prevents the useEffect from running until the user interacts with the specified field
            return;
        }

        if (email[1] !== email[0]) {
            setEmailErr(old => [old[0], true]);                 // The emails are not the same
        } else {
            setEmailErr(old => [old[0], false]);                // The emails are the same
        }
    }, [email[1]]);

    // Username Checker useEffect - On username field state change, it checks to see if the user's entered username is available, and if it isn't already taken.
    useEffect(() => {
        if(!userActv) {                                         // Prevents the useEffect from running until the user interacts with the specified field
            return;
        }

        if (user.length < 8 || user.length > 24) {              // The user has entered a username outside of the possible scope of the username's length
            setUserErr(true);
        } else if (/\s/.test(user)) {
            setUserErr(true);
        } else {                                                // The user's username is within the scope, and the code will now check if it is taken or not
            fetch(`${baseAPI()}/api/usernameAvailability`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({user: user})
            })
            .then(response => response.json())
            .then(data => {
                if (data.nameInUse) {
                    setUserErr(true);                       // The username is already taken
                } else {
                    setUserErr(false);                      // The username can be used for signing up
                }
            })
            .catch(error => {
                console.error(error);
                setUserErr(true);                           // There was an error with checking the database, so flag as error to prevent any signup attempts.
            });
        }
    }, [user]);

    // Password Checker useEffect - On first password field change, check each keystroke to see if the password requirements are being met, and update the UI accordingly.
    useEffect (() => {
        if (!pwdActv[0]) {                                          // Prevents the useEffect from running until the user interacts with the specified field
            return;
        }

        if ((password[0].length < 8 || password[0].length > 64)     // Check that the password entered is within the character limit
            && !(/\s/.test(password[0]))) {                         // Also check that there are no spaces within the password as well
            setPwdReq(old => [false, old[1], old[2], old[3], old[4]]);
        } else {
            setPwdReq(old => [true, old[1], old[2], old[3], old[4]]);
        }

        if (!(/[A-Z]/.test(password[0]))) {                        // Check the password for an uppercase letter
            setPwdReq(old => [old[0], false, old[2], old[3], old[4]]);
        } else {
            setPwdReq(old => [old[0], true, old[2], old[3], old[4]]);
        }

        if (!(/[a-z]/.test(password[0]))) {                        // Check the password for a lowercase letter
            setPwdReq(old => [old[0], old[1], false, old[3], old[4]]);
        } else {
            setPwdReq(old => [old[0], old[1], true, old[3], old[4]]);
        }

        if (!(/[0-9]/.test(password[0]))) {                        // Check the password for a number
            setPwdReq(old => [old[0], old[1], old[2], false, old[4]]);
        } else {
            setPwdReq(old => [old[0], old[1], old[2], true, old[4]]);
        }

        if ((/[-`!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?~]/
            .test(password[0]))) {                                 // Check the password for an allowed symbol
            setPwdReq(old => [old[0], old[1], old[2], old[3], true]);
        } else {
            setPwdReq(old => [old[0], old[1], old[2], old[3], false]);
        }
    }, [password[0]])

    // Password Comparison useEffect - On re-enter password field change, checks and makes sure that the two passwords are the exact same
    useEffect(() => {
        if(!pwdActv[1]) {
            return;
        }

        if (password[1] !== password[0]) {
            setPwdErr(true);
        } else {
            setPwdErr(false);
        }
    }, [password[1]])

    const registerNewUser = () => {

        // Run through the error checks for each of the email, username, and password fields and make sure they've been cleared
        if (emailErr[0] || emailErr[1] || userErr || pwdErr || !pwdReq[0] || !pwdReq[1] || !pwdReq[2] || !pwdReq[3] || !pwdReq[4]) {
            console.error("Error: One or more fields are improperly filled! Registration cannot be completed!");
            return;
        }

        // Make sure that the user has entered/selected something in all of the question and answer fields
        for (let i = 0; i < 3; i++) {
            if (questions[0].length <= 0 || questions[0].value === ">--- Select a Security Question ---<") {
                console.error("Error: One or more fields are improperly filled! Registration cannot be completed!");
                return;
            }

            if (answers[0].length <= 0) {
                console.error("Error: One or more fields are improperly filled! Registration cannot be completed!");
                return;
            }
        }

        // If this function has not hit a return statement by now, all fields are correctly filled out and the program will compile the user's input
        // into a JSON Object to send to the backend to be added to the database
        fetch(`${baseAPI()}/api/getRegistration`, {
            method: 'POST',
            credentials: 'include',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                email: email[0],
                user: user,
                pwd: password[0],
                secQuestions: questions,
                secAnswers: answers
            })
        })
        .then(response => {
            console.log("Status: " + response.status);
            return response.text();
        })
        .then(data => {
            login(data);
            nav("/");
        })
        .catch(error => {
            console.error(error);
        });
    }

    {/* ------------------------------------------------------------------ SECURITY QUESTION HANDLING ------------------------------------------------------------------ 
        
        The functions below are made for handling the proper swapping in and out of available security questions during registration. This is to prevent the user from
        being able to select the same security question for each of the three security question slots.
    */}

    const securityQuestions = [ // Contains a set of security questions that can be selected by the user while signing up.
        "What was your childhood nickname?",
        "What year did you graduate from high school?",
        "What was the name of your first pet?",
        "What was the name of the street you grew up on?",
        "What is the middle name of your oldest grandparent?",
        "What was the city where your parents first met?",
        "What was the make and model of your first car?",
    ];
    
    {/* 
        Determines and returns the availability of a question based on whether the list currently has that question, or if that question is currently being used by the
        selected dropdown menu
    */}
    const isQuestionAvailable = (currI) => {
        return securityQuestions.filter(q => !questions.includes(q) || questions[currI] === q)
    }

    // Handles the updating of what questions are currently available based on the selected items.
    const updateQuestions = (i, v) => { // i = index, v = value
        const updatedArray = [...questions]; // Creates a copy of the array to prevent any direct changes to the current state on this function call
        updatedArray[i] = v; // The item at this array slot is updated with the specified value
        setQuestions(updatedArray); // Properly change the set of security questions to the modified array.
    }

    const updateAnswers = (i, a) => {
        const updatedArray = [...answers];
        updatedArray[i] = a;
        setAnswers(updatedArray);
    }

    {/* ---------------------------------------------------------------------------------------------------------------------------------------------------------------- */}

    if (token) {
        return(
            <>
                <h1>Loading...</h1>
            </>
        )
    }

    return (
        <>
            <title>Register | Games on Demand</title> {/* Changes the title of the webpage when viewing this route specifically. */}

            <div className='signup-container'>
                <h1 className='header'>{"< < < Register for Games on Demand Now! > > >"}</h1>
                <p className='subheader'>To register for Games on Demand, add in the following information into the fourm below!</p>
                <hr/>
                <div className='main-fourm'>

                    {/* Code deals with displaying fields for emails, and then confirmation of the email address. */}
                    <div className='email-container-1'>
                        <label>
                            Email Address: 
                            <input className={`${emailErr[0] ? "email-input-1-error" : "email-input-1"}`} // Based on the error state, set the class for styling
                                type='email' value={email[0]} // Email type, value is the first spot in the email state array
                                onChange={(e) => setEmail(old => [e.target.value, old[1]])} // Sets the email state on each keystroke
                                onFocus={() => setEmailActv(old => [true, old[1]])} // Triggers the useEffect to take action
                            />
                        </label>
                    </div>

                    <p style={{paddingLeft: "1%"}}>Please following standard email formatting (user@example.com).</p>

                    <div className='email-container-2'>
                        <label>
                            Re-enter Email Address: 
                            <input className={`${emailErr[1] ? "email-input-2-error" : "email-input-2"}`}
                                type='email' value={email[1]} 
                                onChange={(e) => setEmail(old => [old[0], e.target.value])}
                                onFocus={() => setEmailActv(old => [old[0], true])} // Triggers a useEffect to take action
                            />
                        </label>
                    </div>
                    
                    <hr/>

                    {/* Code deals with displaying fields for username, password, and then confirmation of the password. */}
                    <div className='user-container'>
                        <label>
                            Username: 
                            <input className={`${userErr ? "user-input-error" : "user-input"}`} 
                                value={user} onChange={(u) => setUser(u.target.value)}
                                onFocus={() => setUserActv(true)}
                            />
                        </label>
                    </div>

                    <p style={{paddingLeft: "1%"}}>Usernames should be between 8 - 24 characters.</p>

                    <div className='pass-container-1'>
                        <label>
                            Password: 
                            <input className={`${"pass-input-1"}`} 
                                type="password" value={password[0]} 
                                onChange={(p) => setPassword(old => [p.target.value, old[1]])}
                                onFocus={() => setPwdActv(old => [true, old[1]])}
                            />
                        </label>
                    </div>

                    {/* Lines here are instructions regarding acceptable passwords. When a condition is met, it will be highlighted green via javascript. */}
                    <p style={{paddingLeft: "1%"}}>An acceptable password must contain:</p>
                    <ul>
                        <li className={`${pwdReq[0] ? "req-met" : "req-not-met"}`}>8 or more total characters, excluding spaces. (max: 64)</li>
                        <li className={`${pwdReq[1] ? "req-met" : "req-not-met"}`}>At least one capital letter</li>
                        <li className={`${pwdReq[2] ? "req-met" : "req-not-met"}`}>At least one lowercase letter</li>
                        <li className={`${pwdReq[3] ? "req-met" : "req-not-met"}`}>At least one number</li>
                        <li className={`${pwdReq[4] ? "req-met" : "req-not-met"}`}>At least one symbol</li>
                    </ul>
                    
                    <div className='pass-container-2'>
                        <label>
                            Re-enter Password: 
                            <input className={`${pwdErr ? "pass-input-2-error" : "pass-input-2"}`}
                                type="password" value={password[1]} 
                                onChange={(p) => setPassword(old => [old[0], p.target.value])}
                                onFocus={() => setPwdActv(old => [old[0], true])}
                            />
                        </label>
                    </div>

                    <hr/>

                    {/* Lines here are for creating the fields for security questions. References the functions above in the labeled section. */}
                    <div className='sec-questions'>
                        <label className='sec-label'>Security Questions</label>
                        <p className='sec-instruct'>Choose from the available security questions and provide your answers for each one.</p>
                        <div className='list'>
                            {[0, 1, 2].map((i) => (
                                // Using a React.Fragment, properly label each dropdown menu and input field with the corresponding array positions for later use.
                                <React.Fragment key={i}> {/* Uses full syntax instead of shorthand <></> to allow for the use of the key as a prop. */}
                                    <select className={`q-field q-field-${i}`} value={questions[i]} onChange={(v) => updateQuestions(i, v.target.value)}>
                                        <option value="">--- Select a Security Question ---</option> {/* Default value. It will always be selectable in each menu. */}
                                        {isQuestionAvailable(i).map((q) => ( // Returns each available security question
                                            <option key={q} value={q}>{q}</option>
                                        ))}
                                    </select>
                                    <input className={`a-field a-field-${i}`} value={answers[i]} onChange={(a) => updateAnswers(i, a.target.value)}/>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Creation of the submit button, which will target the submit function. */}
                <button className='submit-Btn' onClick={registerNewUser}>Register</button>
            </div>
        </>
    );
}

export default Register;