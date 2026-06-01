import { useEffect, useState } from "react";
import {Link} from "react-router-dom";
import {supabase} from "./supabase";
import scpLogo from "./scplogo.jpg";

export default function Navmenu() {

    const [item, setItem] = useState([]);
    
    useEffect(() => {
        const fetchItems = async () => {
            const {data, error} = await supabase.from("SCP").select("*");
            if (error) {
                console.error("Error fetching items:", error);
            } else {
                setItem(data || []);
            }
        };
        fetchItems();
    }, []);
    
    return (
        <nav className="home_navbar">
            <div className="navbar-brand">
                <img
                    src={scpLogo}
                    alt="SCP Foundation logo"
                    className="navbar-logo"
                />
                <span className="navbar-brand-name">SCP Foundation</span>
            </div>
            <ul className="navbar-list">
                <li className="navbar-item">
                    <Link to="/" className="navbar-link">Home</Link>
                </li>
                <li className="navbar-item">
                    <Link to="/admin" className="navbar-link">Admin Panel</Link>
                </li>
            </ul>
        </nav>
    )
}
