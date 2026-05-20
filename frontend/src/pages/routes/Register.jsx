import React, { use, useState } from 'react';
import './stylesheets/Register.css'

function Register () {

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
    
    const [questions, setQuestions] = useState(["", "", ""]); // useState setup for security questions. Allows a use state to be updated for the three dropdown menus below.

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

    {/* ---------------------------------------------------------------------------------------------------------------------------------------------------------------- */}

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

                    {/* Code deals with displaying fields for username, password, and then confirmation of the password. */}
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

                    {/* Lines here are instructions regarding acceptable passwords. When a condition is met, it will be highlighted green via javascript. */}
                    <p className='pwd-criteria'>An acceptable password must contain:</p>
                    <ul>
                        <li className='pwd-req-1'>8 or more total characters</li>
                        <li className='pwd-req-2'>At least one capital letter</li>
                        <li className='pwd-req-3'>At least one lowercase letter</li>
                        <li className='pwd-req-4'>At least one number</li>
                        <li className='pwd-req-5'>At least one symbol</li>
                    </ul>
                    
                    <div className='pass-container-2'>
                        <label>
                            Re-enter Password: 
                            <input className='pass-input-2' type="password"/>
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
                                    <input className={`a-field a-field-${i}`}/>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Creation of the submit button, which will target the submit function. */}
                <button className='submit-Btn'>Register</button>
            </div>
        </>
    );
}

export default Register;