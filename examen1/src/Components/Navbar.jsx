
import { Link } from "@tanstack/react-router";

const Navbar = () => {
    return (
        <nav style={{display: "flex", gap: "1rem", padding: "1rem"}}>
            <Link to="/" activeProps={{style:{fontWeight:'bold'}}}>index</Link>
            <Link to="/Carparts" activeProps={{style:{fontWeight:'bold'}}}>Car parts</Link>
        </nav>
    )
}

export default Navbar;
