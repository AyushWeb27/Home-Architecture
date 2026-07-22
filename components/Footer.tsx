const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <p className="footer-copyright">
                    &copy; {currentYear} Home Architecture. All rights reserved.
                </p>
                <p className="footer-credit">
                    Design By{" "}
                    <a
                        href="https://www.sunnyit.co.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                    >
                        Sunny IT
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;

