import { use, useEffect, useState } from 'react';
import './stylesheets/CatalogCard.css';
import PropTypes from 'prop-types';

function DateFormatter(unixSeconds) {
    if (!unixSeconds) { // No meaningful parameter was applied, so the release date will be set to unknown
        return 'Unknown';
    }

    // If given a proper release date, take the unix timestamp and turn it into a proper date below
    return new Date(unixSeconds * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function CatalogCard(
    {
        name = "PLACEHOLDER", summary = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", cover = "https://placehold.co/200x250",
        url = "", releaseDate = null
    }
) {
    const [outNow, setOutNow] = useState(false);

    useEffect(() => { // Determines if the given release date says that the game should currently be out now, or is coming soon, which is reflected in the output
        if (!releaseDate) {
            setOutNow(false);
            return;
        }

        if (releaseDate <= Math.floor(Date.now() / 1000)) {
            setOutNow(true);
            return;
        } else {
            setOutNow(false);
            return;
        }
    }, [])

    return(
        <>
        <div className='main-card'>
            <div className='cover-side'>
                <img src={cover}/> {/* If the sent cover is undefined, the placeholder present will be used. */}
            </div>
            <div className='text-side'>
                <h1>{name}</h1>
 
                <p>
                    {`${outNow ? // Depending on the value from the useEffect, the card will specify the initial release date or if the game is coming soon.
                        `First Released: ${DateFormatter(releaseDate)}` 
                    : 
                        `Coming Soon: ${DateFormatter(releaseDate)}`}`}
                </p>

                {/* In case the summary provide is an empty value, default to hard-coded text to tell the user that there is no summary available. */}
                {summary ?
                <>
                    <p>{summary}</p>
                </>
                :
                <>
                    <p>This game does not have an available summary.</p>
                </>
                }    

                <a className='learn-more' href={url} target="_blank" rel="noopener noreferrer">{`Learn More > > >`}</a>
            </div>
        </div>
        <p></p>
        </>
    );
}

CatalogCard.PropTypes = {
    name: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    cover: PropTypes.string,
    url: PropTypes.string.isRequired,
    releaseDate: PropTypes.number
}

export default CatalogCard;