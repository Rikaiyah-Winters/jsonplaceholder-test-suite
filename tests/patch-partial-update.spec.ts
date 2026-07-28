import {test, expect, request} from "@playwright/test";

test("Partial update only changes the specified field", async ({request}) => {
    const newTitle = {
        title: "Patched Title"
    };

    const response = await request.patch("https://jsonplaceholder.typicode.com/posts/1", {data: newTitle});

    await expect(response.status()).toBe(200);

    const post = await response.json();

    expect(post.title).toBe(newTitle.title);
    expect(post).toHaveProperty("id");
    expect(post.id).toEqual(expect.any(Number));
    expect(post).toHaveProperty("body");
    expect(post.title).toEqual(expect.any(String));
    expect(post).toHaveProperty("userId");
    expect(post.userId).toEqual(expect.any(Number));
})