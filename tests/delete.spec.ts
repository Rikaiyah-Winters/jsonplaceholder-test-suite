import {test, expect, request} from "@playwright/test";

test("Delete a post by id, returns 200 with empty body", async ({request}) => {
    const response = await request.delete("https://jsonplaceholder.typicode.com/posts/1");
    const post = await response.json();

    expect(response.status()).toBe(200);
    expect(post).toStrictEqual({});

    //jsonplaceholder returns 200 + {} post.
    //Real restful would return 204 No Content
});

test("Delete non-existent post returns 200", async ({request}) => {
    const response = await request.delete("https://jsonplaceholder.typicode.com/posts/9999");
    expect(response.status()).toBe(200);
    //real api would return 404
    const post = await response.json();
    expect(post).toStrictEqual({});
})