import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect } from "vitest";
import CreateBlog from "./CreateBlog";

test("Calls createBlog with the right details when a new blog is created", async () => {
	const user = userEvent.setup();
	const createBlog = vi.fn();

	render(<CreateBlog createBlog={createBlog} />);

	const showFormButton = screen.getByText("Create new blog");

	await user.click(showFormButton);

	const titleInput = screen.getByLabelText("title", { exact: false });
	const authorInput = screen.getByLabelText("author", { exact: false });
	const urlInput = screen.getByLabelText("url", { exact: false });

	await user.type(titleInput, "Hello world");
	await user.type(authorInput, "naod");
	await user.type(urlInput, "www.helloworld.com");

	const createButton = screen.getByText("Create");

	await user.click(createButton);

	expect(createBlog).toHaveBeenLastCalledWith({
		title: "Hello world",
		author: "naod",
		url: "www.helloworld.com",
	});

	// expect(createBlog.mock.calls[0][0].title).toBe("Hello world");
	// expect(createBlog.mock.calls[0][0].author).toBe("naod");
	// expect(createBlog.mock.calls[0][0].url).toBe("www.helloworld.com");
});
