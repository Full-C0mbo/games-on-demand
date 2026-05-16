import './stylesheets/Header.css'
import placeholderAvatar from '../../assets/images/avatar_placeholder.png'

function Header() {
    return(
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

                    <div className='dd-btn'>
                        <span className='pfp'> <img src={placeholderAvatar}/> </span>
                        <div className='dd-menu'>
                            <a href='/login'>Login</a>
                            <a href='/register'>Signup</a>
                        </div>
                    </div>                  
                    
                </div>
            </header>

        </>
    );
}

export default Header