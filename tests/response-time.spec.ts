import {test, expect, request} from "@playwright/test";

test("Response performance (time)", async ({request}) => {
    const startTime = Date.now();
    const response = await request.get("https://jsonplaceholder.typicode.com/posts");
    const endTime = Date.now();

    expect(response.status()).toBe(200); //always test status before testing response time

    const elapsed = endTime - startTime;

    expect(elapsed).toBeLessThan(2000); //jsonplaceholder is usually <500ms

    console.log(`GET /posts response time: ${elapsed}ms`)
})