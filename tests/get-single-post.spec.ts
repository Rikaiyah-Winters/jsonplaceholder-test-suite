import {test, expect, request } from "@playwright/test";

test("Retrieve a single post by valid id", async ({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

    await expect(response.status()).toBe(200);

    const firstPost = await response.json();

    //id must === 1
    //userId must === 1
    //assert body is an object, not array
    //assert non-empty/non-null title and body
    await expect(firstPost.id).toEqual(1);
    await expect(firstPost.userId).toEqual(1);

    await expect(firstPost.body).not.toBe(null);
    await expect(typeof firstPost.body).toBe("string");

    await expect(firstPost.title).not.toBe(null);
    await expect(typeof firstPost.title).toBe("string");

    console.log("First data point :", firstPost);
});

test("Request non-existent id returns 404", async({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/101");

    await expect(response.status()).toBe(404);

    const post = await response.json();

    console.log(post);

    await expect(post).toStrictEqual({});
});

test("Non-numeric id returns 404", async ({request}) => {
    //this one is questionable...
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/abd");

    await expect(response.status()).toBe(404);
    await expect(response.status()).not.toBe(500);
})

test("Boundaries id=1 and id=100 return valid posts", async ({request}) =>{
    const response1 = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const response100 = await request.get("https://jsonplaceholder.typicode.com/posts/100");

    const post1 = await response1.json();
    const post100 = await response100.json();

    await expect(post1.id).toBe(1)
    await expect(post100.id).toBe(100)

    await expect(response1.status()).toBe(200);
    await expect(response100.status()).toBe(200);
})