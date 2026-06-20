import { useEffect } from 'react';
import './stylesheets/Catalog.css'

function Catalog() {

    useEffect(() => {
        fetch('api/igdb/getFields', {
            method: 'GET'
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
        .catch(error => console.log(error));
    }, [])

    return (
        <>
        </>
    )

}

export default Catalog;