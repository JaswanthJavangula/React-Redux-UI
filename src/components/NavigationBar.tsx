import { Link } from "react-router-dom";
import '../css/NavigationBar.css';
function NavigationBar() {
    return (
        <nav className="navigation-bar">
            <div className="navigation-bar-content">
                <Link to="/">Home</Link>
                <Link to="/favorites">Favorites</Link>
            </div>
        </nav>
    )
}

export default NavigationBar;