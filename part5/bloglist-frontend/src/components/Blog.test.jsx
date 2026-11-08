import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect } from "vitest";
import Blog from "./Blog";

const blog = {
	id: "19",
	title: "Hello world",
	author: "naod",
	url: "www.example.com",
	likes: 10,
	user: {
		username: "naod",
	},
};

const blogUser = { userId: "1" };

describe("Blog component displays", () => {
	test("title and author by default", () => {
		const { container } = render(<Blog blog={blog} />);
		const visibleElement = container.querySelector(".visible-section");

		expect(visibleElement).not.toBeNull();
		expect(container).toHaveTextContent(blog.title);
		expect(container).toHaveTextContent(blog.author);
		expect(container).not.toHaveTextContent(blog.url);
		expect(container).not.toHaveTextContent(blog.likes);
	});

	test("number of likes and url when the button controlling the shown details is clicked", async () => {
		const { container } = render(<Blog blog={blog} user={blogUser} />);
		const showButton = container.querySelector(".show-hide-btn");
		const user = userEvent.setup();

		await user.click(showButton);

		expect(container).toHaveTextContent(blog.title);
		expect(container).toHaveTextContent(blog.author);
		expect(container).toHaveTextContent(blog.likes);
		expect(container).toHaveTextContent(blog.url);
	});
});

test("The recieved event handler prop of the component is called twice if the like button is clicked twice", async () => {
	const likeHandler = vi.fn();
	const user = userEvent.setup();

	const { container } = render(
		<Blog blog={blog} user={blogUser} handleLikeUpdate={likeHandler} />,
	);
	const showButton = container.querySelector(".show-hide-btn");
	await user.click(showButton);

	const likeButton = screen.getByText("Like");

	await user.click(likeButton);
	await user.click(likeButton);

	expect(likeHandler.mock.calls).toHaveLength(2);
});
