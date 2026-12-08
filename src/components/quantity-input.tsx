import { useState } from "react";
import { MAX_QUANTITY } from "../context/cart-context";

interface QuantityInputProps {
	value: number;
	onChange: (value: number) => void;
	/** Accessible name of the thing being counted, e.g. a product title. */
	label: string;
	min?: number;
	max?: number;
}

export function QuantityInput({
	value,
	onChange,
	label,
	min = 1,
	max = MAX_QUANTITY,
}: Readonly<QuantityInputProps>) {
	// While the user is typing we show their raw text (so the field can be
	// momentarily empty); on blur we fall back to the real value.
	const [draft, setDraft] = useState<string | null>(null);

	const commit = (n: number) => {
		setDraft(null);
		onChange(Math.min(max, Math.max(min, n)));
	};

	const handleChange = (raw: string) => {
		setDraft(raw);
		const n = Number(raw);
		if (raw.trim() !== "" && Number.isInteger(n) && n >= min && n <= max) {
			onChange(n);
		}
	};

	return (
		<div className="qty">
			<button
				type="button"
				className="qty__btn"
				aria-label={`Decrease quantity of ${label}`}
				disabled={value <= min}
				onClick={() => commit(value - 1)}
			>
				−
			</button>
			<input
				className="qty__input"
				type="number"
				inputMode="numeric"
				aria-label={`Quantity of ${label}`}
				min={min}
				max={max}
				value={draft ?? value}
				onChange={(e) => handleChange(e.target.value)}
				onBlur={() => {
					const n = Number(draft);
					if (draft === null) return;
					commit(
						draft.trim() === "" || Number.isNaN(n) ? value : Math.round(n),
					);
				}}
			/>
			<button
				type="button"
				className="qty__btn"
				aria-label={`Increase quantity of ${label}`}
				disabled={value >= max}
				onClick={() => commit(value + 1)}
			>
				+
			</button>
		</div>
	);
}
