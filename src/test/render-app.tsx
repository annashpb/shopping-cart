import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../app";

export const renderApp = (route = "/") =>
	render(
		<MemoryRouter initialEntries={[route]}>
			<App />
		</MemoryRouter>,
	);
