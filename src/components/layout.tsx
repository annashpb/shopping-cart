import { Outlet } from "react-router-dom";
import { CartModal } from "./cart-modal";
import { Header } from "./header";

export function Layout() {
	return (
		<>
			<Header />
			<main className="container main">
				<Outlet />
			</main>
			<footer className="footer">
				Data by fakestoreapi.com · a practice project
			</footer>
			<CartModal />
		</>
	);
}
