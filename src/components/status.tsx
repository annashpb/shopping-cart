interface LoadingProps {
	label?: string;
}

export function Loading({ label = "Loading…" }: Readonly<LoadingProps>) {
	return (
		<p className="status" role="status">
			{label}
		</p>
	);
}

interface ErrorMessageProps {
	message: string;
}

export function ErrorMessage({ message }: Readonly<ErrorMessageProps>) {
	return (
		<p className="status status--error" role="alert">
			Could not load data: {message}
		</p>
	);
}
