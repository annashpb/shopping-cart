import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { mockApi } from "./test/fixtures";
import { renderApp } from "./test/render-app";

beforeEach(() => {
	mockApi();
});

const addToCartFor = async (
	user: ReturnType<typeof userEvent.setup>,
	title: string,
) => {
	const card = (await screen.findByRole("heading", { name: title })).closest(
		"article",
	)!;
	return {
		card,
		add: () =>
			user.click(within(card).getByRole("button", { name: /add to cart/i })),
	};
};

describe("routing & navigation", () => {
	it("renders the home page with header navigation", async () => {
		renderApp("/");
		expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
			/you\s*needed/i,
		);
		const nav = screen.getByRole("navigation", { name: "Main" });
		expect(within(nav).getByRole("link", { name: "Home" })).toBeInTheDocument();
		expect(await screen.findByText("Top rated right now")).toBeInTheDocument();
	});

	it("navigates to the shop and to an item page", async () => {
		const user = userEvent.setup();
		renderApp("/");
		await user.click(screen.getByRole("link", { name: "Shop" }));
		expect(
			await screen.findByRole("heading", { name: "Shop" }),
		).toBeInTheDocument();
		await user.click(await screen.findByRole("link", { name: "Backpack" }));
		expect(
			await screen.findByRole("heading", { level: 1, name: "Backpack" }),
		).toBeInTheDocument();
		expect(screen.getByText("A sturdy backpack")).toBeInTheDocument();
	});

	it("shows a message for an unknown product", async () => {
		renderApp("/shop/999");
		expect(await screen.findByText("Product not found.")).toBeInTheDocument();
	});
});

describe("shop page", () => {
	it("renders a card per product", async () => {
		renderApp("/shop");
		expect(
			await screen.findByRole("heading", { name: "Backpack" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Gold Ring" }),
		).toBeInTheDocument();
		expect(
			screen.getAllByRole("button", { name: /add to cart/i }),
		).toHaveLength(2);
	});

	it("shows an error when the API fails", async () => {
		const { vi } = await import("vitest");
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("", { status: 500 })),
		);
		renderApp("/shop");
		expect(await screen.findByRole("alert")).toHaveTextContent(/500/);
	});
});

describe("cart", () => {
	it("adds the chosen quantity and updates the header badge", async () => {
		const user = userEvent.setup();
		renderApp("/shop");
		const { card, add } = await addToCartFor(user, "Backpack");
		const qty = within(card).getByRole("spinbutton");
		await user.clear(qty);
		await user.type(qty, "3");
		await add();
		expect(screen.getByLabelText("3 items in cart")).toBeInTheDocument();
		expect(qty).toHaveValue(1); // card resets after adding
	});

	it("merges repeated adds of the same product", async () => {
		const user = userEvent.setup();
		renderApp("/shop");
		const { add } = await addToCartFor(user, "Backpack");
		await add();
		await add();
		expect(screen.getByLabelText("2 items in cart")).toBeInTheDocument();
	});

	it("opens as a modal, lets you change quantities, and removes items", async () => {
		const user = userEvent.setup();
		renderApp("/shop");
		await (await addToCartFor(user, "Backpack")).add();
		await (await addToCartFor(user, "Gold Ring")).add();

		await user.click(screen.getByRole("button", { name: /^cart/i }));
		const dialog = screen.getByRole("dialog");
		expect(within(dialog).getByTestId("cart-total")).toHaveTextContent(
			"$125.50",
		);

		await user.click(
			within(dialog).getByRole("button", {
				name: "Increase quantity of Backpack",
			}),
		);
		expect(within(dialog).getByTestId("cart-total")).toHaveTextContent(
			"$225.50",
		);

		// decrementing from 1 to 0 removes the item
		await user.click(
			within(dialog).getByRole("button", {
				name: "Decrease quantity of Gold Ring",
			}),
		);
		expect(within(dialog).queryByText("Gold Ring")).not.toBeInTheDocument();
		expect(within(dialog).getByTestId("cart-total")).toHaveTextContent(
			"$200.00",
		);

		await user.click(
			within(dialog).getByRole("button", { name: "Remove Backpack" }),
		);
		expect(within(dialog).getByText("Your cart is empty.")).toBeInTheDocument();
	});

	it("closes with the close button and Escape", async () => {
		const user = userEvent.setup();
		renderApp("/");
		await user.click(screen.getByRole("button", { name: /^cart/i }));
		await user.click(screen.getByRole("button", { name: "Close cart" }));
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		await user.click(screen.getByRole("button", { name: /^cart/i }));
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("adds from the item page and opens the cart", async () => {
		const user = userEvent.setup();
		renderApp("/shop/2");
		await screen.findByRole("heading", { level: 1, name: "Gold Ring" });
		await user.click(
			screen.getByRole("button", { name: "Increase quantity of Gold Ring" }),
		);
		await user.click(screen.getByRole("button", { name: /add to cart/i }));
		const dialog = await screen.findByRole("dialog");
		await waitFor(() =>
			expect(within(dialog).getByTestId("cart-total")).toHaveTextContent(
				"$51.00",
			),
		);
	});
});
