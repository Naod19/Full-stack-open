import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Blog from "./Blog";

const blog = {
	id: "19",
	title: "Hello world",
	author: "naod",
	url: "www.example.com",
	likes: 10,
	user: {
		username: "naod",
		id: "111",
	},
};

const blogUser = { userId: "1" };

describe("Blog component displays", () => {
	test("blog information and number of likes to unauthenticated user but buttons are not displayed", () => {
		render(<Blog blog={blog} />);

		const likeBtn = screen.queryByRole("button", { name: "Like" });
		const deleteBtn = screen.queryByRole("button", { name: "remove" });

		expect(screen.getByText("Hello world")).toBeDefined();
		expect(screen.getByText("likes: 10")).toBeDefined();
		expect(likeBtn).toBeNull();
		expect(deleteBtn).toBeNull();
	});

	test("the like button only to authenticated users who are not the blog creators", () => {
		render(<Blog blog={blog} user={blogUser} />);

		const likeBtn = screen.queryByRole("button", { name: "Like" });
		const deleteBtn = screen.queryByRole("button", { name: "remove" });

		expect(likeBtn).not.toBeNull();
		expect(deleteBtn).toBeNull();
	});

	test("the delete button to the authenticated blog creator", () => {
		const blogCreatot = { userId: "111" };
		render(<Blog blog={blog} user={blogCreatot} />);

		const deleteBtn = screen.queryByRole("button", { name: "remove" });
		expect(deleteBtn).not.toBeNull();
	});
});

test("The recieved event handler prop of the component is called twice if the like button is clicked twice", async () => {
	const likeHandler = vi.fn();
	const user = userEvent.setup();

	render(<Blog blog={blog} user={blogUser} handleLikeUpdate={likeHandler} />);
	const likeButton = screen.queryByRole("button", { name: "Like" });

	await user.click(likeButton);
	await user.click(likeButton);

	expect(likeHandler.mock.calls).toHaveLength(2);
});
