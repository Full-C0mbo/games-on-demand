import './stylesheets/Profile.css';
import placeholderAvatar from '../../../assets/images/avatar_placeholder.png';
import { getUser } from '../../../assets/components/UserConfig';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import baseAPI from '../../../assets/components/ApiConfig';


function Profile () {
    const userInfo = getUser();
    const {username} = useParams();
    const [bio, setBio] = useState("");
    const [displayName, setDisplayName] = useState("");

    const nav = useNavigate();

    useEffect(() => {
        if (userInfo === false) { // Redirect the user to the login page if they try to access this page while logged out
            nav("/login");
        }   
    }, [userInfo]) // Tells the program to only run this on change to userInfo

    // Perform several database calls to get the necessary information for displaying the user's profile
    useEffect(() => { // Gets information such as the user's bio
        if (userInfo) {
            console.log(`user: ${userInfo.username}`);

            fetch(`${baseAPI()}/api/profileInfo`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({user: userInfo.username})
            })
            .then(response => response.json())
            .then(data => {
                setDisplayName(data.displayName);
                setBio(data.bio);
            })
            .catch(error => console.error(error));
        } 
    }, [userInfo])

    useEffect(() => { // Controls the page title
        if (displayName !== "") {
            document.title = `Profile | ${displayName}`;
        } else if (userInfo && userInfo.username) {
            document.title = `Profile | ${userInfo.username}`;
        } else {
            document.title = `Profile`;
        }
    }, [userInfo, displayName])

    const IntroCard = () => {
        return(
            <>
                <div className='intro-card'>
                    <img src={placeholderAvatar}/>
                    <h1>{displayName}</h1>
                    <hr/>
                    <p>{bio}</p>
                </div>
            </>
        );
    }

    // If the user's token is currently being loaded, display a simple loading message while waiting
    if (userInfo === undefined) {
        return (
            <>
                <title>Profile</title>
                <div>Loading...</div>
            </>
        );
    }

    // If the user's token failed to properly load, display nothing and wait for redirection
    if (userInfo === null) {
        return null;
    }

    // If all checks pass, render the normal content.
    return (
        <>
            <IntroCard/>
        </>
    );
}

export default Profile;
