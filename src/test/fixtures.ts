import { vi } from "vitest";
import type { Product } from "../types";

export const products: Product[] = [
	{
		id: 1,
		title: "Backpack",
		price: 100,
		description: "A sturdy backpack",
		category: "men's clothing",
		image: "https://example.com/1.png",
		rating: { rate: 3.9, count: 120 },
	},
	{
		id: 2,
		title: "Gold Ring",
		price: 25.5,
		description: "A shiny ring",
		category: "jewelery",
		image: "https://example.com/2.png",
		rating: { rate: 4.8, count: 40 },
	},
];

/** Stubs global fetch to serve the fixture products. */
export function mockApi() {
	const fetchMock = vi.fn((url: string) => {
		const single = /\/products\/(\d+)$/.exec(url);
		if (single) {
			const p = products.find((x) => x.id === Number(single[1]));
			return Promise.resolve(
				new Response(p ? JSON.stringify(p) : "", { status: 200 }),
			);
		}
		return Promise.resolve(
			new Response(JSON.stringify(products), { status: 200 }),
		);
	});
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}
