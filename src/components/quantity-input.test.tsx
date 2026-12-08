import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { QuantityInput } from "./quantity-input";

function Harness({ min }: { min?: number }) {
	const [v, setV] = useState(1);
	return <QuantityInput value={v} onChange={setV} label="Thing" min={min} />;
}

describe("QuantityInput", () => {
	it("increments and decrements", async () => {
		const user = userEvent.setup();
		render(<Harness />);
		const input = screen.getByRole("spinbutton", {
			name: /quantity of thing/i,
		});
		await user.click(screen.getByRole("button", { name: /increase/i }));
		expect(input).toHaveValue(2);
		await user.click(screen.getByRole("button", { name: /decrease/i }));
		expect(input).toHaveValue(1);
	});

	it("disables decrement at the minimum", () => {
		render(<Harness />);
		expect(screen.getByRole("button", { name: /decrease/i })).toBeDisabled();
	});

	it("accepts typed values", async () => {
		const user = userEvent.setup();
		render(<Harness />);
		const input = screen.getByRole("spinbutton");
		await user.clear(input);
		await user.type(input, "12");
		expect(input).toHaveValue(12);
	});

	it("restores the last valid value when left empty", async () => {
		const user = userEvent.setup();
		render(<Harness />);
		const input = screen.getByRole("spinbutton");
		await user.clear(input);
		await user.tab();
		expect(input).toHaveValue(1);
	});

	it("clamps values above the max on blur", async () => {
		const user = userEvent.setup();
		render(<Harness />);
		const input = screen.getByRole("spinbutton");
		await user.clear(input);
		await user.type(input, "500");
		await user.tab();
		expect(input).toHaveValue(99);
	});
});
