import './stylesheets/HomepageCard.css'
import PropTypes from 'prop-types'

function HomepageCard(
    {image = "https://placehold.co/400x200", altText = "Lorem ipsum dolor sit amet.",
header = "PLACEHOLDER", description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
) {

    return (
        <>
            <div className='card-container'>
                <img className='card-image' src={image} alt={altText} />
                <h1>{header}</h1>
                <p>{description}</p>
            </div>
        </>
    )

}

HomepageCard.propTypes = {
    image: PropTypes.string.isRequired,
    altText: PropTypes.string,
    header: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired
}

export default HomepageCard;