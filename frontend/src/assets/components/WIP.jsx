import { useEffect } from 'react';
import './stylesheets/WIP.css';

function WIP() { // A component to be added to pages that are being worked on, but not in a state to be displayed yet

    useEffect(() => { // Prevents scrolling when on the WIP page.
        document.documentElement.classList.add('overflowing');
        document.body.classList.add('overflowing');

        return(() => { // Remove these class names from html and body when navigating away.a
            document.documentElement.classList.remove('overflowing');
            document.body.classList.remove('overflowing');
        });
    }, [])

    return (
        <>
            <div className='wip'>
                <h1>UNDER CONSTRUCTION</h1>
                <p>This page is a work in progress!</p>
            </div>
        </>
    )
}

export default WIP;