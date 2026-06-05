import './stylesheets/Header.css'
import placeholderAvatar from '../../assets/images/avatar_placeholder.png'
import { getUser } from '../../assets/components/UserConfig';

function Header() {
    const userInfo = getUser();
    
    return(
        // Contains the navigation bar that is displayed at the top of every page. The nav bar contains links back to the homepage, the catalog, auctions, and the
        // help pages. From the avatar icon, the user can first login or signup. Afterwards, hovering over the icon displays links to their profiles, messages, etc.
        <>
            <header className='header-container'>
                <div className='nav-bar'>
                    <span> <a href='/'>Homepage</a> </span>
                    |
                    <span> <a href='/'>Browse the Catalog</a> </span>
                    |
                    <span> <a href='/'>View Auctions</a> </span>
                    |
                    <span> <a href='/'>Help</a> </span>  
                    
                    <div className='dd'>
                        <button class dd-btn>
                            <img src={placeholderAvatar}/>
                        </button>
                        <div className='dd-items'>
                            { userInfo ?
                                <>
                                    <a href='/'>Profile</a>
                                    <a href='/'>Your Games</a>
                                    <a href='/'>Friends</a>
                                    <a href='/'>Logout</a>
                                </>
                            :
                                <>
                                    <a href='/login'>Login</a>
                                    <a href='/register'>Signup</a>
                                </>
                            }
                        </div>
                    </div>

                    {
                        /*
                    <div className='dd-btn'>
                        { userInfo ?
                            <a href='/'>True</a>
                        :
                            <a href='/'>False</a>
                        }
                        <span className='pfp'> <img src={placeholderAvatar}/> </span>
                        <div className='dd-menu'>
                            <a href='/login'>Login</a>
                            <a href='/register'>Signup</a>
                        </div>
                        
                    </div> 
                    */                 
                    }
                </div>
            </header>

        </>
    );
}

export default Header