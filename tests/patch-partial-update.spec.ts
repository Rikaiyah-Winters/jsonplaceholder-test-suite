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

test("PATCH with no changed fields still returns 200", async ({request}) =>{
    //send GET /posts/1 and save the existing title
    //send PATCH /posts/1 with the same title vale
    //assert status 200
    //expect status 200. response body is unchanged

    const responseGet = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const post = await responseGet.json();
    const existingTitle = post.title;

    const newTitle = existingTitle;
    const responsePatch = await request.patch("https://jsonplaceholder.typicode.com/posts/1", {data: newTitle});

    expect(responsePatch.status()).toBe(200);
    expect(newTitle).toBe(existingTitle);

});