import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { BrowserRouter, Routes, Route, Outlet} from 'react-router-dom'
import Home from '../routes/Home.jsx'
import Login from '../routes/Login.jsx'
import Register from '../routes/Register.jsx'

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
        <BrowserRouter>
            <Routes>
                <Route element={<PageLayout/>}> {/* Targets the const function PageLayout. */}

                    {/* Paths that can be accessed from the landing page. */}
                    <Route path='/' element={<Home/>}/>
                    <Route path='/login' element={<Login/>}/>
                    <Route path='/register' element={<Register/>}/>
                    
                </Route>
            </Routes>
        </BrowserRouter>
    )

}

export default Router;