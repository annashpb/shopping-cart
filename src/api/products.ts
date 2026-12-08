import type { Product } from "../types";

const BASE_URL = "https://fakestoreapi.com";

async function getJson<T>(path: string): Promise<T> {
	const res = await fetch(`${BASE_URL}${path}`);
	if (!res.ok) throw new Error(`Request failed (${res.status})`);
	// fakestoreapi answers unknown ids with an empty 200 body.
	const text = await res.text();
	return (text ? JSON.parse(text) : null) as T;
}

export const fetchProducts = () => getJson<Product[]>("/products");
export const fetchProduct = (id: string | number) =>
	getJson<Product | null>(`/products/${id}`);
