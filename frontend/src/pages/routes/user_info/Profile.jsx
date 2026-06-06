import './stylesheets/Profile.css';
import placeholderAvatar from '../../../assets/images/avatar_placeholder.png';
import { getUser } from '../../../assets/components/UserConfig';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

function Profile () {
    const userInfo = getUser();
    const {username} = useParams();

    useEffect(() => {
        if (userInfo === false) { // Redirect the user to the login page if they try to access this page while logged out
            window.location.replace("/login");
        }
    }, [userInfo]) // Tells the program to only run this once on change to userInfo

    useEffect(() => { // Controls the page title
        if (userInfo && userInfo.username) {
            document.title = `Profile | ${userInfo.username}`;
        } else {
            document.title = `Profile`;
        }
    }, [userInfo])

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
            <title>Profile | {userInfo.username}</title>
        </>
    );
}

export default Profile;
