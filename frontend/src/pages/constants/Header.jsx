import './stylesheets/Header.css'
import placeholderAvatar from '../../assets/images/avatar_placeholder.png'
import { getUser } from '../../assets/components/UserConfig';
import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { getAuth } from '../../assets/components/AuthConfig';

function Header() {
    const userInfo = getUser();
    const {username} = useParams();
    const {logout} = getAuth();

    const goToTopOfPage = () => {
        document.body.scrollTop = 0; // Safari
        document.documentElement.scrollTop = 0; // Chrome, Firefox, IE, Opera
    }

    useEffect(() => {
        const scrollController = () => {
            const scrollBtn = document.getElementById('top-btn');
            
            if (scrollBtn) {
                // document.body is for Safari browsers
                // document.documentElement is for Chrome, Firefox, Internet Explorer, and Opera browsers
                scrollBtn.style.display = (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) ? "block" : "none";
            }
        };

        window.addEventListener('scroll', scrollController);
        return () => window.removeEventListener('scroll', scrollController); // Remove event listener when component is removed from page
    }, [])
    
    return(
        // Contains the navigation bar that is displayed at the top of every page. The nav bar contains links back to the homepage, the catalog, auctions, and the
        // help pages. From the avatar icon, the user can first login or signup. Afterwards, hovering over the icon displays links to their profiles, messages, etc.
        <>
            <button className='page-top' id='top-btn' onClick={goToTopOfPage}>
                <span className="material-symbols-outlined">arrow_circle_up</span>
            </button>
            <header className='header-container'>
                <div className='nav-bar'>
                    <span> <Link to='/'>Homepage</Link> </span>
                    |
                    <span> <Link to='/catalog'>Browse the Catalog</Link> </span>
                    |
                    <span> <Link to='/auctions'>View Auctions</Link> </span>
                    |
                    <span> <Link to='/help'>Help</Link> </span>  
                    
                    <div className='dd'>
                        <button className='dd-btn'>
                            <img src={placeholderAvatar}/>
                        </button>
                        <div className='dd-items'>
                            { userInfo ?
                                <>
                                    <Link to={`/profile/${userInfo.username.toLowerCase()}`}>Profile</Link>
                                    <Link to='/'>Your Games</Link>
                                    <Link to='/'>Friends</Link>
                                    <Link to='/'>Settings</Link>
                                    <button className='logout-style' onClick={logout}>Logout</button>
                                </>
                            :
                                <>
                                    <Link to='/login'>Login</Link>
                                    <Link to='/register'>Signup</Link>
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