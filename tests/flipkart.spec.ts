import test from "@playwright/test";

test ("checking the sewater count on flipcard", async ({page})=> {



    await page.goto("https://www.flipkart.com/");

    // await page.waitForTimeout(2000);

    await page.locator('(//input[@name="q"])[1]').fill("Sweater");



})