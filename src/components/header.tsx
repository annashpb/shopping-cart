import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/cart-context";

export function Header() {
	const { totalCount, openCart } = useCart();
	return (
		<header className="header">
			<div className="container header__inner">
				<Link to="/" className="logo">
					<span className="logo__mark">◐</span> Lumen&nbsp;Market
				</Link>
				<nav aria-label="Main" className="nav">
					<NavLink to="/" end>
						Home
					</NavLink>
					<NavLink to="/shop">Shop</NavLink>
				</nav>
				<button type="button" className="cart-btn" onClick={openCart}>
					<span aria-hidden="true">🛒</span>
					<span>Cart</span>
					<span
						className="cart-btn__badge"
						aria-label={`${totalCount} items in cart`}
					>
						{totalCount}
					</span>
				</button>
			</div>
		</header>
	);
}
