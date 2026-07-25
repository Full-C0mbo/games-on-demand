import Router from './Router.jsx'
import { ProvideUser } from '../../assets/components/UserConfig.jsx';
import { Authtentication } from '../../assets/components/AuthConfig.jsx';

function App(){
    return (
        <>
            <Authtentication>
                <ProvideUser>
                    <Router/>
                </ProvideUser>
            </Authtentication>
        </>
    );
}

export default App