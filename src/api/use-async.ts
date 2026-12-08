import { useEffect, useState } from "react";

export interface AsyncState<T> {
	data: T | null;
	loading: boolean;
	error: string | null;
}

interface Settled<T> {
	key: unknown;
	data: T | null;
	error: string | null;
}

/** Runs `load` whenever `key` changes, ignoring stale responses. */
export function useAsync<T>(
	load: () => Promise<T>,
	key: unknown,
): AsyncState<T> {
	const [settled, setSettled] = useState<Settled<T> | null>(null);

	useEffect(() => {
		let cancelled = false;
		load().then(
			(data) => !cancelled && setSettled({ key, data, error: null }),
			(err: unknown) =>
				!cancelled &&
				setSettled({
					key,
					data: null,
					error: err instanceof Error ? err.message : "Something went wrong",
				}),
		);
		return () => {
			cancelled = true;
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);

	// Anything settled for a different key is stale, so we're loading again.
	if (!settled || settled.key !== key)
		return { data: null, loading: true, error: null };
	return { data: settled.data, loading: false, error: settled.error };
}
