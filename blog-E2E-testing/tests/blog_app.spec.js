const { test, expect, beforeEach, describe } = require("@playwright/test");
const { login, createBlog } = require("./helper");

describe("Blog app", () => {
	beforeEach(async ({ page, request }) => {
		await request.post("/api/testing/reset");
		await request.post("/api/users", {
			data: {
				name: "naod yemane",
				username: "naod",
				password: "00000",
			},
		});
		await request.post("/api/users", {
			data: {
				name: "second user",
				username: "2nd",
				password: "12345",
			},
		});
		await page.goto("/");
	});

	test("login form is shown", async ({ page }) => {
		await page.getByText("Login").click();
		await expect(
			page.getByText("Login into the application"),
		).toBeVisible();
		await expect(page.getByLabel("username")).toBeVisible();
		await expect(page.getByLabel("password")).toBeVisible();
	});

	describe("Login", () => {
		test("succeeds with correct credentials", async ({ page }) => {
			await login(page, "naod", "00000");
			const notificationDiv = page.locator(".notification");
			await expect(notificationDiv).toHaveText("naod is logged in");
			await expect(
				page.getByRole("heading", { name: "Blogs" }),
			).toBeVisible();
			await expect(page.getByLabel("username")).not.toBeVisible();
			await expect(page.getByLabel("password")).not.toBeVisible();
		});

		test("fails with wrong credentials", async ({ page }) => {
			await login(page, "naod", "wrong");

			const notificationDiv = page.locator(".notification");
			await expect(notificationDiv).toHaveText(
				"Wrong username or password",
			);
			await expect(notificationDiv).toHaveCSS("border-style", "solid");
			await expect(notificationDiv).toHaveCSS("color", "rgb(255, 0, 0)");
		});
	});

	describe("When logged in", () => {
		beforeEach(async ({ page }) => {
			await login(page, "naod", "00000");
			await createBlog(page, {
				title: "Blog from playwright",
				author: "naod",
				url: "placeholder.com",
			});
		});

		test("a new blog can be created", async ({ page }) => {
			await expect(
				page.getByRole("link", {
					name: "Blog from playwright by naod",
				}),
			).toBeVisible();
		});

		test("a blog can be liked", async ({ page }) => {
			await page
				.getByRole("link", { name: "Blog from playwright by naod" })
				.click();
			await page.getByRole("button", { name: "Like" }).click();

			await expect(page.getByText("likes: 1")).toBeVisible();
		});

		test("a blog can be deleted by the user who created it", async ({
			page,
		}) => {
			page.on("dialog", (dialog) => dialog.accept());
			await page
				.getByRole("link", { name: "Blog from playwright by naod" })
				.click();
			await page.getByRole("button", { name: "remove" }).click();

			await expect(
				page.getByText("Blog from playwright - naod"),
			).not.toBeVisible();
		});

		test("only the user who created the blog can see the delete button", async ({
			page,
		}) => {
			await page.getByRole("button", { name: "Logout" }).click();
			await login(page, "2nd", "12345");
			await createBlog(page, {
				title: "Blog by the second user",
				author: "2nd",
				url: "placeholder.com",
			});

			// first blog
			await page
				.getByRole("link", { name: "Blog from playwright by naod" })
				.click();

			await expect(
				page.getByRole("heading", "Blog from playwright by naod"),
			).toBeVisible();

			await expect(
				page.getByRole("button", { name: "remove" }),
			).toHaveCount(0);

			await page.getByRole("link", { name: "Blogs" }).click();

			// second blog
			await page
				.getByRole("link", { name: "Blog by the second user by 2nd" })
				.click();

			await expect(
				page.getByRole("heading", "Blog by the second user by 2nd"),
			).toBeVisible();

			await expect(
				page.getByRole("button", { name: "remove" }),
			).toHaveCount(1);
		});

		// test("Blogs are arranged in descending according to their likes", async ({
		// 	page,
		// 	request,
		// }) => {
		// 	const blogs = [
		// 		{
		// 			title: "Second Blog",
		// 			author: "Author 2",
		// 			url: "http://blogs.com",
		// 		},
		// 		{
		// 			title: "Third Blog",
		// 			author: "Author 3",
		// 			url: "http://blogs.com",
		// 		},
		// 	];

		// 	await createBlog(page, blogs[0]);
		// 	await createBlog(page, blogs[1]);

		// 	const firstBlog = page
		// 		.locator(".blog")
		// 		.filter({ hasText: "Blog from playwright" });
		// 	const secondBlog = page
		// 		.locator(".blog")
		// 		.filter({ hasText: "Second Blog" });
		// 	const thirdBlog = page
		// 		.locator(".blog")
		// 		.filter({ hasText: "Third Blog" });

		// 	// first blog likes(5)
		// 	await firstBlog.getByRole("button", { name: "view" }).click();
		// 	for (let i = 0; i < 5; i++) {
		// 		await firstBlog.getByRole("button", { name: "Like" }).click();
		// 		await expect(page.getByText(`likes: ${i + 1}`)).toBeVisible();
		// 	}

		// 	// second blog likes(8)
		// 	await secondBlog.getByRole("button", { name: "view" }).click();
		// 	for (let i = 0; i < 8; i++) {
		// 		await secondBlog.getByRole("button", { name: "Like" }).click();
		// 		await expect(page.getByText(`likes: ${i + 1}`)).toBeVisible();
		// 	}

		// 	// third blog likes(3)
		// 	await thirdBlog.getByRole("button", { name: "view" }).click();
		// 	for (let i = 0; i < 3; i++) {
		// 		await thirdBlog.getByRole("button", { name: "Like" }).click();
		// 		await expect(page.getByText(`likes: ${i + 1}`)).toBeVisible();
		// 	}

		// 	await expect(page.locator(".visible-section")).toHaveText([
		// 		/Second Blog - Author 2/,
		// 		/Blog from playwright - naod/,
		// 		/Third Blog - Author 3/,
		// 	]);
		// });
	});
});
