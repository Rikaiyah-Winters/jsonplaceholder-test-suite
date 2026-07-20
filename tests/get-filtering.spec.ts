import { test, expect, request } from "@playwright/test";

test("Filter posts by userId and return correct subset", async ({ request }) => {
    for (let i = 1; i <= 10; i++) {
        const response = await request.get(`https://jsonplaceholder.typicode.com/posts?userId=${i}`);
        await expect(response.status()).toBe(200);

        const posts = await response.json();

        await expect(posts).toHaveLength(10);

        for (let post of posts) {
            await expect(post.userId).toBe(i);
        }
    }
});

test("Filter by non-existent userId returns empty array", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts?userId=999");
    await expect(response.status()).toBe(200); //not a 404 because it returns SOMETHING, an empty array
    const posts = await response.json();

    await expect(Array.isArray(posts)).toBe(true);
    await expect(posts).toHaveLength(0);
})

test("unknown query parameter is ignored", async ({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts?so=no");
    await expect(response.status()).toBe(200);

    //should return all reg 100 posts
    const posts = response.json()
    await expect(posts).toHaveLength(100);
})