import test from "@playwright/test";



test("Iframe Action", async({page})=> {


    await page.goto("https://automatewithbipin.com/", {waitUntil: "networkidle"});

    await page.locator("//div[text()='Nested iFrame']").click();

const frame1= await page.frameLocator("//iframe[@id='outerFrame']"); //first Iframe

const inputbox1= await page.locator("//input[@id='outerInput']"); //input box in frame 1

const frame2= frame1.frameLocator("//iframe[@id='innerFrame']"); //second Iframe 

const inputbox2= await page.locator("//input[@id='innerInput']"); //inputbox inside 2nd Iframe 

    

await frame1.locator(inputbox1).fill("this is first Iframe");

await page.waitForTimeout(2000);

await frame2.locator(inputbox2).fill("this is second I frame");

await page.waitForTimeout(1000);

await frame1.locator(inputbox1).clear();

await frame1.locator(inputbox1).fill("changing the input of 1st frame");

await page.waitForTimeout(2000);



})



// note : we cannot switch to 2 nd iframe directly and work on the elements prsent in it; We have to follow chaining of frames (frame1--> frame2 --> webElements)  

test.only("direct calling of frame 2", async ({page})=> {


   await page.goto("https://automatewithbipin.com/", {waitUntil: "networkidle"});

    await page.locator("//div[text()='Nested iFrame']").click();


// const frame2= await page.frameLocator("//iframe[@id='innerFrame']"); //second Iframe 


const frame2 = await page.frame({ name: "innerFrame" });

const inputbox2=  frame2?.locator("//input[@id='innerInput']").fill("Hello inner frame "); //inputbox inside 2nd Iframe 

//  await frame2.locator(inputbox2).fill("direct input to frame 2");

await page.waitForTimeout(2000);






})