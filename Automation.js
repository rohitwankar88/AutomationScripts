const { Builder, By, until } = require('selenium-webdriver');

async function debugElementInteraction() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Assume a test page is available at this URL with a form and a 'Submit' button
        // The button might appear after some delay or be nested within other elements.
        await driver.get('http://www.example.com/form-with-submit');

        // BUG: This locator is too generic and might not wait for the specific element.
        //Solution : Wait until the submit button with text submit is located.
        let submitButton = await driver.wait(until.elementLocated(By.xpath("//button[normalize-space()='Submit']")),10000);

        //wait until the utton is visible
        await driver.wait(until.elementIsVisible(submitButton),10000);
        //wait until button is enabled
        await driver.wait(until.elementIsVisible(submitButton),10000);

        await submitButton.click();

        console.log('Successfully Clicked the Button.');
        // In a real scenario, an assertion would follow here.
    }
    catch (error){
        console.error("Error interacting with submit button : ", error);
    } 
    finally {
        await driver.quit();
    }
}

debugElementInteraction();