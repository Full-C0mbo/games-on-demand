import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { BrowserRouter, Routes, Route, Outlet, Navigate, useNavigate} from 'react-router-dom'
import Home from '../routes/Home.jsx'
import Login from '../routes/Login.jsx'
import Register from '../routes/Register.jsx'
import Profile from '../routes/user_info/Profile.jsx'
import { getUser } from '../../assets/components/UserConfig.jsx'
import Catalog from '../routes/catalog_info/Catalog.jsx'
import NotFound from '../routes/NotFound.jsx'
import Auctions from '../routes/catalog_info/Auctions.jsx'
import Help from '../routes/Help.jsx'

function ProfileRedirect() { // Settings for if the user attempts to reach their profile via /profile and not /profile/{username}
    const userInfo = getUser();
    document.title = `Profile`;

    if (userInfo === undefined) { return (<div>Loading...</div>); } // Page is loading
    if (userInfo === false) { nav("/login"); } // User isn't logged in
    return <Navigate to={`/profile/:${userInfo.username}`}/>; // Navigate to the user's profile using the appropriate path
}

function NavLogout() { // Handles calling the api for logging the user out
    const nav = useNavigate();

    fetch('/api/logout', {
        method: 'POST'
    })
    .then(response => response.json())
    .then(nav("/"))
    .catch(error => console.log(error));

    return null; // The page isn't meant to display anything. Just a temporary place while the user is logged out
}

function Router() { 

    // Defines the overall layout, regardless of what route is selected
    const PageLayout = () => {
        return (
            <>
                <Header/>
                <Outlet/>
                <Footer/>
            </>
        )
    }

    // Use the BrowserRouter to sort through routes based on their paths. Return the route with the matching path.
    return (
        <BrowserRouter basename='/gamesondemand/'>
            <Routes>
                <Route element={<PageLayout/>}> {/* Targets the const function PageLayout. */}

                    {/* Paths that can be accessed from the landing page. Placed in the Outlet portion of PageLayout and used when the corresponding path is accessed*/}
                    <Route path='/' element={<Home/>}/> {/* Base webpage */}
                    <Route path='/login' element={<Login/>}/>
                    <Route path='/logout' element={<NavLogout/>}/>
                    <Route path='/register' element={<Register/>}/>
                    <Route path='/profile/:username' element={<Profile/>}/>
                    <Route path='/catalog' element={<Catalog/>}/>
                    <Route path='/auctions' element={<Auctions/>}/>
                    <Route path='/help' element={<Help/>}/>

                    <Route path='/profile' element={<ProfileRedirect/>}/> {/* Catches the user typing just 'profile' and redirects them as necessary */}
                    <Route path='*' element={<NotFound/>}/> {/* Catches all invalid paths */}
                </Route>
            </Routes>
        </BrowserRouter>
    )

}

export default Router;