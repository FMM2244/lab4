
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

export default function Navbar() {
	return (
		<>
			<nav>
				<Link to="/" >Home</Link>
				<Link to="/books" >Books</Link>
			</nav>
		</>
	);
}