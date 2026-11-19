import { expect, test } from "@playwright/test";
import { createNote, loginWith } from "./helper";

test.describe("Note app", () => {
	test.beforeEach(async ({ page, request }) => {
		await request.post("/api/testing/reset");
		await request.post("/api/users", {
			data: {
				name: "Naod yemane",
				username: "naod",
				password: "00000",
			},
		});

		await page.goto("/");
	});

	test("front page can be opened", async ({ page }) => {
		const locater = page.getByText("Notes");
		await expect(locater).toBeVisible();
		await expect(
			page.getByText(
				`Note app, Department of Computer Science, University of Helsinki ${new Date().getFullYear()}`,
			),
		).toBeVisible();
	});

	test("user can log in", async ({ page }) => {
		await loginWith(page, "naod", "00000");

		await expect(page.getByText("naod yemane logged in")).toBeVisible();
	});

	test("login fails with the wrong password", async ({ page }) => {
		await loginWith(page, "naod", "wrong");

		const errorDiv = page.locator(".error");
		await expect(errorDiv).toContainText("Invalid username or password");
		await expect(errorDiv).toHaveCSS("border-style", "solid");
		await expect(errorDiv).toHaveCSS("color", "rgb(255, 0, 0)");

		await expect(page.getByText("naod yemane logged in")).not.toBeVisible();
	});

	test.describe("when logged in", () => {
		test.beforeEach(async ({ page }) => {
			await loginWith(page, "naod", "00000");
		});

		test("a note can be created", async ({ page }) => {
			await createNote(page, "a note created by playwright");
			await expect(
				page.getByText("a note created by playwright"),
			).toBeVisible();
		});

		test.describe("and several note exists", () => {
			test.beforeEach(async ({ page }) => {
				await createNote(page, "first note");
				await createNote(page, "second note");
				await createNote(page, "third note");
			});

			test("one of those can be made nonimportant", async ({ page }) => {
				await page.pause();
				const secondElement = page
					.getByText("second note")
					.locator("..");

				await secondElement
					.getByRole("button", { name: "make not important" })
					.click();

				await expect(
					secondElement.getByText("make important"),
				).toBeVisible();
			});
		});
	});
});
