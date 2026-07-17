import { use, useEffect, useState } from 'react';
import './stylesheets/Catalog.css'
import CatalogCard from '../../../assets/components/CatalogCard';
import searchIcon from '../../../assets/images/search_25dp.png';
import baseAPI from '../../../assets/components/ApiConfig';

function Catalog() {

    const [games, setGames] = useState([]);
    const [searchValue, setSearchValue] = useState("");
    const [limit, setLimit] = useState(10);
    const [sortVal, setSortVal] = useState("");
    const [sortOrder, setSortOrder] = useState(-1);
    const [openFilter, setOpenFilter] = useState(false);
    
    const[pValue] = useState([6, 149]);                                                                             // Holds the values of the PC platform's IDs
    const[nValue] = useState([4, 18, 19, 21, 33, 20, 159, 55, 41, 137, 130, 508]);                                  // Holds the values of Nintendo's platform IDs
    const[sValue] = useState([7, 8, 9, 48, 167, 38, 46]);                                                           // Holds the values of PlayStation platform IDs
    const[xValue] = useState([11, 12, 49, 169]);                                                                    // Holds the values of Xbox's platform IDs

    const[pGames, setPGames] = useState(() => new Array(pValue.length).fill(true));                                 // Control the states of the PC Buttons
    const[nGames, setNGames] = useState(() => new Array(nValue.length).fill(true));                                 // Controls the states of Nintendo buttons
    const[sGames, setSGames] = useState(() => new Array(sValue.length).fill(true));                                 // Controls the states of PlayStation buttons
    const[xGames, setXGames] = useState(() => new Array(xValue.length).fill(true));                                 // Controls the states of Xbox buttons

    const [platforms, setPlatforms] = useState(() => [...pValue, ...nValue, ...sValue, ...xValue]);                 // The actual array of platform IDs

    useEffect(() => { // Initial useEffect to run on page load. Gets an unfiltered list of games using the API below. Runs only once.
        fetch(`${baseAPI()}/api/igdb/getFields`, {
            method: 'GET'
        })
        .then(response => response.json())
        .then(data => setGames(data))
        .catch(error => console.error(error));
    }, [])

    const paramSearch = () => {
        fetch(`${baseAPI()}/api/igdb/queryWithParams`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                sortOrder: sortOrder,
                sortVal: sortVal,
                search: searchValue,
                limit: limit,
                platforms: platforms
            })
        })
        .then(response => response.json())
        .then(data => setGames(data))
        .catch(error => console.error(error));
    }

    /**
     * Handles editing what platform indexes are in the platform array. Value contains the value of the index to either add, or search for and remove.
     * Type refers to the four game arrays above. Whichever setter for the game array provided will have its value altered to the opposite of the current
     * value. Index refers to which value in the game array needs to be changed. All of this corresponds to the button pressed regarding separate platforms
     * on the interface.
     */
    const editPlatforms = (value, type, index) => {
        if (platforms.includes(value, 0)) {
            setPlatforms(old => old.filter(e => e !== value));      // Remove the platform ID
        } else {
            setPlatforms(old => [...old, value]);                   // Add the platform ID
        }

        type(old => old.map((v, i) => i === index ? !v : v));   // Control the array corresponding to the button pressed
    }

    const editAllPlatforms = () => {
        if (platforms.length === 25) {
            setPlatforms([]); // Set platforms to an empty array with no IDs
            
            // Swap all buttons to their false state
            setPGames(new Array(pValue.length).fill(false));
            setNGames(new Array(nValue.length).fill(false));
            setXGames(new Array(xValue.length).fill(false));
            setSGames(new Array(sValue.length).fill(false));
        } else {
            setPlatforms(() => [...pValue, ...nValue, ...sValue, ...xValue]); // Re-add all the IDs

            // Swap all buttons to their true state
            setPGames(new Array(pValue.length).fill(true));
            setNGames(new Array(nValue.length).fill(true));
            setXGames(new Array(xValue.length).fill(true));
            setSGames(new Array(sValue.length).fill(true));
        }
    }

    return (
        <>
            <title>Catalog | Games on Demand</title>
            <p className='note'>*Note: Sorting cannot be used with the search bar due to how IGDB's API works. Searches will always hold priority over sorting.</p>
            <div className='search-div'>
                <div className='search-row'>
                    {/* Set up the search bar here */}
                    <input className='search-txt' placeholder='Search by specific names here.' value={searchValue} onChange={(v) => setSearchValue(v.target.value)}/>
                    <span className='search-options'>
                        <span className='sort-wrapper'>
                            {/* Sorting options */}
                            <button className='sort-btn'>Sort By</button>
                            <div className='sort-dropdown'>
                                <button className={`${sortOrder === 0 ? "asc-btn-y" : "asc-btn"}`} onClick={() => setSortOrder(0)}>Ascending</button>
                                <button className={`${sortOrder === 1 ? "desc-btn-y" : "desc-btn"}`} onClick={() => setSortOrder(1)}>Descending</button>
                                <button className='no-sort-btn' onClick={() => setSortOrder(-1)}>None</button>
                            </div>
                        </span>
                        {/* Button for opening the filter row */}
                        <button className={`${openFilter ? 'filter-btn-open' : 'filter-btn'}`} onClick={() => setOpenFilter(old => !old)}>
                            Filters <span className="material-symbols-outlined">arrow_drop_down</span>
                        </button>
                        <button className='search-btn' onClick={paramSearch}>
                            <img src={searchIcon}/>
                        </button>
                    </span>
                </div>

                {/* The Filter Row */}
                <div className={`${openFilter ? 'filter-row' : 'filter-row-off'}`}>
                    {/* Limit the number of queries that can be displayed */}
                    <span className='limit-sect'>
                        Games to Display:
                        <button className={`${limit === 10 ? "lim-10-y" : "lim-10"}`} onClick={() => setLimit(10)}>10</button>
                        <button className={`${limit === 25 ? "lim-25-y" : "lim-25"}`} onClick={() => setLimit(25)}>25</button>
                        <button className={`${limit === 50 ? "lim-50-y" : "lim-50"}`} onClick={() => setLimit(50)}>50</button>
                    </span>
                    {/* Choose what platforms you want to view */}
                    <span className='platform-sect'>
                        Platforms:
                        <span className='platform-options'>
                            <button className='all-platforms' onClick={() => editAllPlatforms()}>{`${platforms.length === 25 ? "Deselect All" : "Select All"}`}</button>
                            <span className='choose-platforms'>
                                <span className='pc-platforms'> {/* PC */}
                                    PC:
                                    <button className={`${pGames[0] ? "pc-win" : ""}`} onClick={() => editPlatforms(pValue[0], setPGames, 0)}> Windows</button>
                                    <button className={`${pGames[1] ? "pc-98" : ""}`} onClick={() => editPlatforms(pValue[1], setPGames, 1)}>PC-98</button>
                                </span>
                                <span className='nintendo-platforms'> {/* Nintendo */}
                                    Nintendo:
                                    <span className='nintendo-buttons'>
                                        <button className={`${nGames[0] ? "n64" : ""}`} onClick={() => editPlatforms(nValue[0], setNGames, 0)}>N64</button>
                                        <button className={`${nGames[1] ? "nes" : ""}`} onClick={() => editPlatforms(nValue[1], setNGames, 1)}>NES</button>
                                        <button className={`${nGames[2] ? "snes" : ""}`} onClick={() => editPlatforms(nValue[2], setNGames, 2)}>SNES</button>
                                        <button className={`${nGames[3] ? "gcube" : ""}`} onClick={() => editPlatforms(nValue[3], setNGames, 3)}>GameCube</button>
                                        <button className={`${nGames[4] ? "gboy" : ""}`} onClick={() => editPlatforms(nValue[4], setNGames, 4)}>Game Boy</button>
                                        <button className={`${nGames[5] ? "ds" : ""}`} onClick={() => editPlatforms(nValue[5], setNGames, 5)}>DS</button>
                                        <button className={`${nGames[6] ? "dsi" : ""}`} onClick={() => editPlatforms(nValue[6], setNGames, 6)}>DSI</button>
                                        <button className={`${nGames[7] ? "wii" : ""}`} onClick={() => editPlatforms(nValue[7], setNGames, 7)}>Wii</button>
                                        <button className={`${nGames[8] ? "wiiU" : ""}`} onClick={() => editPlatforms(nValue[8], setNGames, 8)}>Wii U</button>
                                        <button className={`${nGames[9] ? "ds3" : ""}`} onClick={() => editPlatforms(nValue[9], setNGames, 9)}>3DS</button>
                                        <button className={`${nGames[10] ? "sw" : ""}`} onClick={() => editPlatforms(nValue[10], setNGames, 10)}>Switch</button>
                                        <button className={`${nGames[11] ? "sw2" : ""}`} onClick={() => editPlatforms(nValue[11], setNGames, 11)}>Switch 2</button>
                                    </span>
                                </span>
                                <span className='playstation-platforms'> {/* PlayStation */}
                                    PlayStation:
                                    <span className='playstation-buttons'>
                                        <button className={`${sGames[0] ? "ps1" : ""}`} onClick={() => editPlatforms(sValue[0], setSGames, 0)}>PS1</button>
                                        <button className={`${sGames[1] ? "ps2" : ""}`} onClick={() => editPlatforms(sValue[1], setSGames, 1)}>PS2</button>
                                        <button className={`${sGames[2] ? "ps3" : ""}`} onClick={() => editPlatforms(sValue[2], setSGames, 2)}>PS3</button>
                                        <button className={`${sGames[3] ? "ps4" : ""}`} onClick={() => editPlatforms(sValue[3], setSGames, 3)}>PS4</button>
                                        <button className={`${sGames[4] ? "ps5" : ""}`} onClick={() => editPlatforms(sValue[4], setSGames, 4)}>PS5</button>
                                        <button className={`${sGames[5] ? "psp" : ""}`} onClick={() => editPlatforms(sValue[5], setSGames, 5)}>PSP</button>
                                        <button className={`${sGames[6] ? "psv" : ""}`} onClick={() => editPlatforms(sValue[6], setSGames, 6)}>PSVita</button>
                                    </span>
                                </span>
                                <span className='xbox-platforms'> {/* Xbox */}
                                    Xbox:
                                    <button className={`${xGames[0] ? "xOrigin" : ""}`} onClick={() => editPlatforms(xValue[0], setXGames, 0)}>Original</button>
                                    <button className={`${xGames[1] ? "x360" : ""}`} onClick={() => editPlatforms(xValue[1], setXGames, 1)}>360</button>
                                    <button className={`${xGames[2] ? "xOne" : ""}`} onClick={() => editPlatforms(xValue[2], setXGames, 2)}>One</button>
                                    <button className={`${xGames[3] ? "xSXS" : ""}`} onClick={() => editPlatforms(xValue[3], setXGames, 3)}>Series X/S</button>
                                </span>
                            </span>
                        </span>
                    </span>
                </div>
            </div>

            {/* Using the .map() function, the cards designed to display each retrieved game are all rendered in a loop using the below code, with the ID
                as the key point to control the loop. */}
            {games.map(game => (
                <div key={game.id}>
                    <CatalogCard name={game.name} summary={game.summary} url={game.url} releaseDate={game.first_release_date} 
                    cover={game.cover ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${game.cover.image_id}.jpg` : undefined}/>
                </div>
            ))}
        </>
    )

}

export default Catalog;