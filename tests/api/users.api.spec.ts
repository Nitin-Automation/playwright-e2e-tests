import { test, expect, request } from "@playwright/test";
import { log } from "../helpers/logger.js";

test.describe("Rest API demo", () => {
    const baserURL = "https://reqres.in/api";
    //Get Method
    test("should get the user details", async ({ request }) => {
        // Make a get call
        await log("info", `making a get call by using ${baserURL}`);
        const res = await request.get(`${baserURL}/users?page=2`, {
            headers: {
                "x-api-key": "reqres_95b1e378c1974780a9a54876e7c4e950",
            },
        });
        //Assert the status code
        expect(res.status()).toBe(200);
        await log("info", `The response status is: ${res.status()}`);

        //get the user data from the response
        const userData = await res.json();
        log("info", `The user data is: ${JSON.stringify(userData)}`);
    });

    // POST method
    test("should create user by post API", async ({ request }) => {
        // Make a post call
        log("info", `Making the post call by using: ${baserURL}`);
        const payload = {
            name: "Nitin",
            job: "QA automation",
        };
        const res = await request.post(`${baserURL}/api/users`, {
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "reqres_95b1e378c1974780a9a54876e7c4e950",
            },
            data: payload,
        });
        //Assert the status code
        expect(res.status()).toBe(201);
        await log("info", `The response status is: ${res.status()}`);

        //get the user data from the response
        const resData = await res.json();
        log("info", `Response data from post call: ${JSON.stringify(resData)}`);
    });
});

/**
 * var request = require('request');
var options = {
  'method': 'POST',
  'url': 'https://reqres.in/api/users',
  'headers': {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    "name": "Nitin",
    "job": "QA automation"
  })

};
request(options, function (error, response) {
  if (error) throw new Error(error);
  console.log(response.body);
});

 */

/** var request = require("request");
var options = {
    method: "GET",
    url: "https://reqres.in/api/users?page=2",
    headers: {
        "x-api-key": "reqres_95b1e378c1974780a9a54876e7c4e950",
    },
};
request(options, function (error, response) {
    if (error) throw new Error(error);
    console.log(response.body);
});
*/
