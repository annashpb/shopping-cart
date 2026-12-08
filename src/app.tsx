import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout";
import { CartProvider } from "./context/cart-context";
import { HomePage } from "./pages/home-page";
import { ItemPage } from "./pages/item-page";
import { ShopPage } from "./pages/shop-page";

export function App() {
	return (
		<CartProvider>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<HomePage />} />
					<Route path="shop" element={<ShopPage />} />
					<Route path="shop/:id" element={<ItemPage />} />
					<Route
						path="*"
						element={
							<p className="status" role="alert">
								Page not found.
							</p>
						}
					/>
				</Route>
			</Routes>
		</CartProvider>
	);
}
