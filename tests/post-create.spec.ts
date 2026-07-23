import { test, expect, request } from "@playwright/test";

test("Create new post with valid payload", async ({ request }) => {
    const newPost = {
        title: "My first API test post",
        body: "This post was created by an automated Playwright test.",
        userId: 1,
    }

    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
        data: newPost,
    });

    await expect(response.status()).toBe(201);

    const body = await response.json();

    await expect(body.title).toBe(newPost.title);
    await expect(body.body).toBe(newPost.body);
    await expect(body.userId).toBe(newPost.userId);

    await expect(typeof body.id).toBe("number"); //ask why they don't put await in front of these expects
    await expect(body.id).toBeGreaterThan(0);
})

test("Create post with empty body still returns 201", async ({ request }) => {
    const newPost = {};
    const response = await request.post("https://jsonplaceholder.typicode.com/posts", { data: newPost });

    expect(response.status()).toBe(201);

})

test("POST Content-Type is 'application/json'", async ({ request }) => {

    const newPost = {
        title: "Header check post",
        body: "Testing the Content-Type response header.",
        userId: 1,
    }

    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {data: newPost});

    expect(response.status()).toBe(201);

    const headers = response.headers();
    const contentType = headers["content-type"];

    expect(contentType).toContain("application/json");
});