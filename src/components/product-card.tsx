import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/cart-context";
import { formatPrice } from "../format";
import type { Product } from "../types";
import { QuantityInput } from "./quantity-input";

interface ProductCardProps {
	product: Product;
}

export function ProductCard({ product }: Readonly<ProductCardProps>) {
	const { addItem } = useCart();
	const [quantity, setQuantity] = useState(1);
	const [justAdded, setJustAdded] = useState(false);

	const handleAdd = () => {
		addItem(product, quantity);
		setQuantity(1);
		setJustAdded(true);
		window.setTimeout(() => setJustAdded(false), 1200);
	};

	return (
		<article className="card">
			<Link to={`/shop/${product.id}`} className="card__media">
				<img src={product.image} alt="" loading="lazy" />
			</Link>
			<div className="card__body">
				<span className="chip">{product.category}</span>
				<h3 className="card__title">
					<Link to={`/shop/${product.id}`}>{product.title}</Link>
				</h3>
				<p className="card__price">{formatPrice(product.price)}</p>
				<div className="card__actions">
					<QuantityInput
						value={quantity}
						onChange={setQuantity}
						label={product.title}
					/>
					<button
						type="button"
						className="btn btn--primary"
						onClick={handleAdd}
					>
						Add To Cart
						{justAdded && <span aria-hidden="true"> ✓</span>}
					</button>
				</div>
			</div>
		</article>
	);
}
