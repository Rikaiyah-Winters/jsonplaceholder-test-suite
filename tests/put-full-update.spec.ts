import { test, expect, request } from "@playwright/test";

test("Full update of existing post returns related resource", async ({ request }) => {
    const updatedPost = {
        id: 1,
        title: "Updated",
        body: "New Body 🫦👄💅",
        userId: 1,
    }
    const response = await request.put("https://jsonplaceholder.typicode.com/posts/1", { data: updatedPost })
    //Send PUT to /posts/1 with body: { id: 1, title: 'Updated', body: 'New body', userId: 1 }
    //Assert status 200
    expect(response.status()).toBe(200);
    //Assert response title === 'Updated' and body === 'New body'
    const post = await response.json();

    expect(post.title).toBe(updatedPost.title)
    expect(post.body).toBe(updatedPost.body);
    expect(post.id).toBe(updatedPost.id);
    expect(post.userId).toBe(updatedPost.userId);
})

test("PUT to non-existent ID returns 500", async ({ request }) => {
    const updatedPost = {
        id: 1,
        title: "Updated",
        body: "New Body 🫦👄💅",
        userId: 1,
    }

    const response = await request.put("https://jsonplaceholder.typicode.com/posts/9999", {data: updatedPost});

    await expect(response.status()).toBe(500) //jsonplaceholder thing, in real api
    

});