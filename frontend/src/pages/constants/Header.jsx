import './stylesheets/Header.css'
import placeholderAvatar from '../../assets/images/avatar_placeholder.png'
import { getUser } from '../../assets/components/UserConfig';
import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';

function Header() {
    const userInfo = getUser();
    const {username} = useParams();

    useEffect(() => {
        if (userInfo) {
            console.log(userInfo.username);
        }
    }, [userInfo])
    
    return(
        // Contains the navigation bar that is displayed at the top of every page. The nav bar contains links back to the homepage, the catalog, auctions, and the
        // help pages. From the avatar icon, the user can first login or signup. Afterwards, hovering over the icon displays links to their profiles, messages, etc.
        <>
            <header className='header-container'>
                <div className='nav-bar'>
                    <span> <a href='/'>Homepage</a> </span>
                    |
                    <span> <a href='/catalog'>Browse the Catalog</a> </span>
                    |
                    <span> <a href='/auctions'>View Auctions</a> </span>
                    |
                    <span> <a href='/'>Help</a> </span>  
                    
                    <div className='dd'>
                        <button className='dd-btn'>
                            <img src={placeholderAvatar}/>
                        </button>
                        <div className='dd-items'>
                            { userInfo ?
                                <>
                                    <Link to={`/profile/${userInfo.username.toLowerCase()}`}>Profile</Link>
                                    <a href='/'>Your Games</a>
                                    <a href='/'>Friends</a>
                                    <a href='/'>Settings</a>
                                    <a href='/logout'>Logout</a>
                                </>
                            :
                                <>
                                    <a href='/login'>Login</a>
                                    <a href='/register'>Signup</a>
                                </>
                            }
                        </div>
                    </div>
                </div>
            </header>

        </>
    );
}

export default Header