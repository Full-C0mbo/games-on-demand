import { createContext, useContext, useState, useEffect } from 'react';
import baseAPI from './ApiConfig';
import { getAuth } from './AuthConfig';

const ContextUser = createContext(null);

export function ProvideUser({children}) {
    const [userInfo, setUserInfo] = useState(undefined);
    const {token} = getAuth();
    
    useEffect(() => {
        fetch(`${baseAPI()}/api/whoami`, { // Get the user's credentials if they are logged in
            method: 'POST',
            headers: {'Authorization': `Bearer ${token}`}
        })
        .then(response => {
            if (response.status === 204) {
                return response.text().then(
                    text => {
                        return null;
                    }
                )
            } else if (response.ok) {
                return response.json();
            }
        })
        .then(data => setUserInfo(data ?? false))
        .catch(error => console.error(error));
    }, [token])

    return (
        <ContextUser.Provider value={userInfo}>
            {children}
        </ContextUser.Provider>
    );
}
export function getUser() { return useContext(ContextUser); }