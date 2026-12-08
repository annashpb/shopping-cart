import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProduct } from "../api/products";
import { useAsync } from "../api/use-async";
import { QuantityInput } from "../components/quantity-input";
import { ErrorMessage, Loading } from "../components/status";
import { useCart } from "../context/cart-context";
import { formatPrice } from "../format";

export function ItemPage() {
	const { id = "" } = useParams();
	const {
		data: product,
		loading,
		error,
	} = useAsync(() => fetchProduct(id), id);
	const { addItem, openCart } = useCart();
	const [quantity, setQuantity] = useState(1);

	return (
		<section>
			<Link to="/shop" className="back">
				← Back to shop
			</Link>
			{loading && <Loading label="Loading product…" />}
			{error && <ErrorMessage message={error} />}
			{!loading && !error && !product && (
				<p className="status" role="alert">
					Product not found.
				</p>
			)}
			{product && (
				<div className="item">
					<div className="item__media">
						<img src={product.image} alt={product.title} />
					</div>
					<div className="item__info">
						<span className="chip">{product.category}</span>
						<h1>{product.title}</h1>
						<p className="rating">
							★ {product.rating.rate}{" "}
							<span>({product.rating.count} reviews)</span>
						</p>
						<p className="item__price">{formatPrice(product.price)}</p>
						<p className="item__desc">{product.description}</p>
						<div className="card__actions">
							<QuantityInput
								value={quantity}
								onChange={setQuantity}
								label={product.title}
							/>
							<button
								type="button"
								className="btn btn--primary"
								onClick={() => {
									addItem(product, quantity);
									openCart();
								}}
							>
								Add To Cart
							</button>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
