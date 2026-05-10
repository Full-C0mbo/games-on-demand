import './stylesheets/Header.css'

function Header() {
    return(
        <header className='header-container'>
            <hr/>
            <nav className='nav-bar'>
                <span>
                    <a href='/'>Home</a>
                </span>

                |

                <span>
                    <a href='/'>About</a>
                </span>

                |
            
                <span>
                    <a href='/'>Browse Catalog</a>
                </span>

                | 

                <span>
                    <a href='/'>Auctions</a>
                </span>

                |

               <span>
                    <a href='/'>Login</a>
                </span>
                
            </nav>
            <hr/>
        </header>
    );
}

export default Header