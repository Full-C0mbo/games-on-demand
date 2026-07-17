import './stylesheets/Home.css'
import HomepageCard from '../../assets/components/HomepageCard.jsx';
import { useEffect, useState } from 'react';
import baseAPI from '../../assets/components/ApiConfig.jsx';

function Home () {

    console.log("Base API: " + baseAPI());

    return (
        <>
            <title>Welcome! | Games on Demand</title>
        
            <div className='disclaimer'> {/* Disclaimer to aid in the prevention of real information. */}
                DISCLAIMER: This is a practice website only. Under no circumstances should your personal information be provided.
                </div>
            <h1 className='opener'>Buy Games. Sell Games. Trade Games. Whenever. Wherever.</h1>

            <p>
                Games on Demand is your #1 stop to find good deals on good, old physical (not really) games. Using our extensive catalog of games that grows with each new signup, you
                can purchase your product with our specialty points and even trade them with others! You have a game that you don't want? That's okay. We buy used games
                as well!
            </p>

            {/* Using the template from HomepageCard, create a 2x2 grid of 4 cards with basic introductions to features on the site. */}
            <div className='grid-container'>
                <HomepageCard header='A Wide Variety of Games!'/>
                <HomepageCard header='Track Your Personal Progress!'/>
                <HomepageCard header='Exchange With Others, or Buy From the Catalog!'/>
                <HomepageCard header='Unplayed Games? Already Beaten Games? We Can Buy Them!'/>
            </div>

        </>
    )
}

export default Home;