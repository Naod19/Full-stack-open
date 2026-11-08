import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect } from "vitest";
import Togglable from "./Togglable";

describe("<Togglable />", () => {
	beforeEach(() => {
		render(
			<Togglable buttonLabel="show...">
				<div>Togglable content</div>
			</Togglable>,
		);
	});

	test("renders its children", () => {
		screen.getByText("Togglable content");
	});

	test("at start the children are not displayed", () => {
		const el = screen.getByText("Togglable content");
		expect(el).not.toBeVisible();
	});

	test("after clicking the button, children are displayed", async () => {
		const user = userEvent.setup();
		const button = screen.getByText("show...");
		await user.click(button);

		const el = screen.getByText("Togglable content");
		expect(el).toBeVisible();
	});

	test("toggled content can be closed", async () => {
		const user = userEvent.setup();
		const button = screen.getByText("show...");
		await user.click(button);

		const closeButton = screen.getByText("cancel");
		await user.click(closeButton);

		const el = screen.getByText("Togglable content");
		expect(el).not.toBeVisible();
	});
});
