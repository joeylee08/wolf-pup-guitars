import { NavLink } from "react-router-dom";
import { House, BookOpen, ShoppingCart, Phone, Book } from "lucide-react";

export default function Navbar() {
  return (
		<div className='header'>
			<div className='hero'>
				<h1>Wolf Pup <span>Guitars</span></h1>
			</div>
			<nav className='navbar'>
				<NavLink to="/"><House size={55}/></NavLink>
				<NavLink to="/about"><BookOpen size={55}/></NavLink>
				<NavLink to="/shop"><ShoppingCart size={55}/></NavLink>
				<NavLink to="/contact"><Phone size={55}/></NavLink>
			</nav>
		</div>
    
  );
}