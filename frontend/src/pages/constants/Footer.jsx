import './stylesheets/Footer.css'

function Footer() {
    return(
        <footer className="footer-container">
            <hr/>
            <p id="copyright">Copyright &copy; Full-C0mbo, {new Date().getFullYear()}</p>
        </footer>
    );
}

export default Footer