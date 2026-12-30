import { Link } from "react-router";

export function SiteFooter() {
    return (
        <footer className="site-footer" id="contact">
            <p>© 2026 JANNICK SICKEL. BUILT WITH CARE.</p>
            <div className="legal-notice">
                <Link to="/impressum">Impressum</Link>
                <Link to="/privacy">Privacy Policy</Link>
                <a href="mailto:fake@mail.de">Contact</a>
            </div>
        </footer>
    )
}