import { createContext, useContext, useState, useEffect } from 'react';

const ContextUser = createContext(null);

export function ProvideUser({children}) {
    const [userInfo, setUserInfo] = useState(undefined);
    
    useEffect(() => {
        fetch(`/api/whoami`, { // Get the user's credentials if they are logged in
            method: 'POST',
            credentials: "include"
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
    }, [])

    return (
        <ContextUser.Provider value={userInfo}>
            {children}
        </ContextUser.Provider>
    );
}
export function getUser() { return useContext(ContextUser); }