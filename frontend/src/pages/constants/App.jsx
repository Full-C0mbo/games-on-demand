import Router from './Router.jsx'
import { ProvideUser } from '../../assets/components/UserConfig.jsx';

function App(){
    return (
        <>
            <ProvideUser>
                <Router/>
            </ProvideUser>
        </>
    );
}

export default App