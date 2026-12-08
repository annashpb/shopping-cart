import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import type { CartItem, Product } from "../types";

export const MAX_QUANTITY = 99;

interface CartContextValue {
	items: CartItem[];
	totalCount: number;
	totalPrice: number;
	isOpen: boolean;
	openCart: () => void;
	closeCart: () => void;
	addItem: (product: Product, quantity: number) => void;
	setQuantity: (productId: number, quantity: number) => void;
	removeItem: (productId: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(0, Math.floor(n)));

interface CartProviderProps {
	children: ReactNode;
}

export function CartProvider({ children }: Readonly<CartProviderProps>) {
	const [items, setItems] = useState<CartItem[]>([]);
	const [isOpen, setIsOpen] = useState(false);

	const addItem = useCallback((product: Product, quantity: number) => {
		const qty = clamp(quantity);
		if (qty < 1) return;
		setItems((prev) => {
			const existing = prev.some((i) => i.product.id === product.id);
			if (!existing) return [...prev, { product, quantity: qty }];
			return prev.map((i) =>
				i.product.id === product.id
					? { ...i, quantity: clamp(i.quantity + qty) }
					: i,
			);
		});
	}, []);

	// A quantity below 1 removes the item.
	const setQuantity = useCallback((productId: number, quantity: number) => {
		const qty = clamp(quantity);
		setItems((prev) =>
			qty < 1
				? prev.filter((i) => i.product.id !== productId)
				: prev.map((i) =>
						i.product.id === productId ? { ...i, quantity: qty } : i,
					),
		);
	}, []);

	const removeItem = useCallback((productId: number) => {
		setItems((prev) => prev.filter((i) => i.product.id !== productId));
	}, []);

	const value = useMemo<CartContextValue>(
		() => ({
			items,
			totalCount: items.reduce((sum, i) => sum + i.quantity, 0),
			totalPrice: items.reduce(
				(sum, i) => sum + i.quantity * i.product.price,
				0,
			),
			isOpen,
			openCart: () => setIsOpen(true),
			closeCart: () => setIsOpen(false),
			addItem,
			setQuantity,
			removeItem,
		}),
		[items, isOpen, addItem, setQuantity, removeItem],
	);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
	const ctx = useContext(CartContext);
	if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
	return ctx;
}
