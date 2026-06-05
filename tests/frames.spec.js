const {test,expect} = require('@playwright/test')

test('frames', async({page}) => {


    await page.goto('https://ui.vision/demo/iframes');
    console.log(await page.title());

    //no.of frames

    // const allframes =  await page.frames();

    const frames = await page.frame({url:'https://docs.google.com/forms/u/0/d/e/1FAIpQLScP-K8zi-9ar0MCq93D3VIFhegSNPveBfdLqiMfTYR9Q1iSKQ/formResponse?embedded=true'})
    
    
    const frames1 = await frames.childFrames();
    

    await frames1[0].locator('(//div[@class="x0k1lc MbhUzd"])[1]').check() //checkbox
    




})