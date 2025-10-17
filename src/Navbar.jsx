import React from "react";
import { Link, Links } from "react-router-dom";

const Navbar = () => {
	return (
		<nav className="navbar">
			<h1>My Blog</h1>
			<div className="links ">
				<Link to="/">Home</Link>
				<a href="/">About</a>
				<Link
					to={"/create"}
					style={{
						color: "white",
						backgroundColor: "#f1356d",
						borderRadius: "8px",
					}}
				>
					New blog
				</Link>
			</div>
		</nav>
	);
};

export default Navbar;
