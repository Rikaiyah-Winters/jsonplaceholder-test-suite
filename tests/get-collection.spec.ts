import { test, expect, request } from "@playwright/test";

test("Retrieve all posts returns 100 records", async ({ request }) => {

    const response = await request.get("https://jsonplaceholder.typicode.com/posts");

    await expect(response.ok()).toBeTruthy();
    await expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy()

    expect(posts).toHaveLength(100);

    console.log("First data point", posts[0]);
});

test("Each post contains required fields with correct types", async ({ request }) => {

    const response = await request.get("https://jsonplaceholder.typicode.com/posts");

    await expect(response.status()).toBe(200);

    const posts = await response.json();

    for (const post of posts) {
        expect(post).toHaveProperty("id");
        expect(post.id).toEqual(expect.any(Number));
        expect(typeof post.id).toBe("number");

        expect(post).toHaveProperty("userId");
        expect(post.userId).toEqual(expect.any(Number));


        expect(post).toHaveProperty("title");
        expect(post.title).not.toBe(null)
        expect(post.title).toEqual(expect.any(String));


        expect(post).toHaveProperty("body");
        expect(post.title).not.toBe(null);
        expect(post.body).toEqual(expect.any(String));
    }
})

test("Response Content-Type is application/json", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts");

    await expect(response.status()).toBe(200);
    const headers = await response.headers();

    const contentType = headers["content-type"];
    //expect(response.headers()['content-type']).toContain('application/json');
    expect(contentType).toContain("application/json")

    console.log("Content type is: ", contentType);
});

test("userId values are within the expected range (1-10)", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts");

    await expect(response.status()).toBe(200);

    const posts = await response.json();


    /*for (const post of posts) {
        if (post.userId >= 1 && post.userId <= 10) {
            await expect(post.userId).toBeTruthy()
        } else {
            console.log(`${post.id}'s userId is :`, post.userId)
        }
    }*/

    for (const post of posts) {
        await expect(Number.isInteger(post.userId)).toBeTruthy()
        await expect(post.userId).toBeGreaterThanOrEqual(1);
        await expect(post.userId).toBeLessThanOrEqual(10);
    }
});

test("Post ids are sequential from 1 to 100", async({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts");

    await expect(response.status()).toBe(200);

    const posts = await response.json();

    for (let i = 0; i <= 100; i++) {
        await expect(posts[i].id).toEqual(i+1);
    }
});
