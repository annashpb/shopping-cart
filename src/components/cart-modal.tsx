import { useEffect, useRef } from "react";
import { useCart } from "../context/cart-context";
import { formatPrice } from "../format";
import { QuantityInput } from "./quantity-input";

export function CartModal() {
	const {
		items,
		isOpen,
		closeCart,
		setQuantity,
		removeItem,
		totalPrice,
		totalCount,
	} = useCart();
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isOpen) return;
		closeRef.current?.focus();
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [isOpen, closeCart]);

	if (!isOpen) return null;

	return (
		<div
			className="overlay"
			onMouseDown={(e) => e.target === e.currentTarget && closeCart()}
		>
			<div
				className="modal"
				role="dialog"
				aria-modal="true"
				aria-labelledby="cart-title"
			>
				<header className="modal__header">
					<h2 id="cart-title">Your cart ({totalCount})</h2>
					<button
						ref={closeRef}
						type="button"
						className="icon-btn"
						aria-label="Close cart"
						onClick={closeCart}
					>
						✕
					</button>
				</header>

				{items.length === 0 ? (
					<p className="modal__empty">Your cart is empty.</p>
				) : (
					<ul className="cart-list">
						{items.map(({ product, quantity }) => (
							<li key={product.id} className="cart-row">
								<img src={product.image} alt="" className="cart-row__img" />
								<div className="cart-row__info">
									<p className="cart-row__title">{product.title}</p>
									<p className="cart-row__price">
										{formatPrice(product.price)} each
									</p>
									<QuantityInput
										value={quantity}
										min={0}
										label={product.title}
										onChange={(q) => setQuantity(product.id, q)}
									/>
								</div>
								<div className="cart-row__side">
									<strong>{formatPrice(product.price * quantity)}</strong>
									<button
										type="button"
										className="link-btn"
										aria-label={`Remove ${product.title}`}
										onClick={() => removeItem(product.id)}
									>
										Remove
									</button>
								</div>
							</li>
						))}
					</ul>
				)}

				<footer className="modal__footer">
					<span>Total</span>
					<strong data-testid="cart-total">{formatPrice(totalPrice)}</strong>
				</footer>
			</div>
		</div>
	);
}
