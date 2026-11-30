import { test, expect } from '@playwright/test';



// direct search 
test("checking the sewater count on flipkart", async ({ page }) => {



    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape'); // this also works using keyboard action 

    // await page.locator('//div[text()="Log in for the best experience"]').click()
    // await page.locator('//span[text()="✕"]').click();

    // await page.waitForTimeout(2000);

    await page.locator('(//input[@name="q"])[1]').fill("Sweater");
    await page.keyboard.press("Enter");

    await page.waitForTimeout(2000);


    // let allswet = await page.locator('//div[@id="container"]//img[@class="MZeksS"]').all();
    let allswet = await page.locator('//div[@class="Fo1I0b"]').allTextContents();


    console.log("count of sweater", allswet.length);


    for (let i of allswet) {

        console.log(i);

    }



})

//navigation 

test("navigating to winter store click by click", async ({ page }) => {

    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(1000);
  //  await page.locator('//div[text()="Log in for the best experience"]').click() //buying some time  no need
  try {
    await page.locator('//span[text()="✕"]').click();
    }catch(error){
        console.log("popup not present");  
    } // cross the user login popup

    await page.locator('//div[@class="css-g5y9jx"]//div[text()= "Fashion"]').click();

    await page.waitForTimeout(1000);

    await page.locator('(//div[@class="ThdfW9"]//img [@alt="Image"])[2]').click();

    await page.waitForTimeout(2000);

    //image to ensure focus is on the expected page
    let result :boolean =await page.locator("//a[@class='_3n8fna1co _3n8fna10j _3n8fnaod _3n8fna1 _3n8fnac7 _1i2djtb9 _1i2djtl6 _1i2djtix _1i2djte9 _1i2djtfr']//div[@class='css-g5y9jx']//div[@class='css-g5y9jx']//div//div//img[@alt='Image']").isVisible();

    console.log(result); //is user on expected page ? 

    await page.locator('(//div[text()="Sweaters "])[2]').click(); //[2] form men , 1 for women : indexing 

    await page.waitForTimeout(2000);

    let countswet= await page.locator('//div[@class="Fo1I0b"]').allTextContents(); //.allTextContent() extract all text, .all() not work with for of loop 

    console.log("Sweater count on 1st page: ",countswet.length); // count on first page 

    let allcount= await page.locator('//span[@class="KM04z2"]').textContent();

    console.log("total count:", allcount?.split(" ")[6]);   // ? may be present may not be so optional required 




    // for (let i of countswet){ //if want to print headers of sweater

    //     console.log(i);
        
    // }
    //total count capture



})