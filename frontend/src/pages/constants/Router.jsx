import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { BrowserRouter, Routes, Route, Outlet} from 'react-router-dom'
import Home from '../routes/Home.jsx'
import Login from '../routes/Login.jsx'
import Register from '../routes/Register.jsx'

function Router() {

    const PageLayout = () => {
        return (
            <>
                <Header/>
                <Outlet/>
                <Footer/>
            </>
        )
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PageLayout/>}>
                    <Route path='/' element={<Home/>}/>
                    <Route path='/login' element={<Login/>}/>
                    <Route path='/register' element={<Register/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )

}

export default Router;