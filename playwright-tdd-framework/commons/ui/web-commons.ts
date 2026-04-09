// This file contains common utilities and functions for web automation using Playwright.
// The following imports are used:
// - Page: Represents a single tab or browser window, providing methods to interact with the web page.
// - Locator: Used to define and interact with elements on a web page, offering methods for actions like clicking or typing.
// - expect: A function for assertions in Playwright tests, verifying conditions during test execution.
import type { Page, Locator } from "@playwright/test";
import { expect } from "@playwright/test";


/* Selenium is WebDriver-based and needs an external driver process.
Playwright is native browser automation and gives you page directly, without manually creating a driver object.
Equivalent flow
Selenium: new ChromeDriver() → driver
Playwright: browserType.launch() → browser.newPage() → page*/

// Base class for web page helpers.
// Stores the shared Playwright Page instance and provides a place
// for common web automation utility methods that can be reused
// across page step classes.
export class WebCommons {
    // The Playwright Page instance used for interacting with the web page.
    page: Page;

    // The constructor initializes the WebCommons class with a Playwright Page instance.
    constructor(page: Page) {
        // Assign the provided Page instance to the class property for use in methods.
        this.page = page;
    }       

    // common method to generate webelement from the locator
    async getElement(locator: string): Promise<Locator> {
        // Use the Page instance to create and return a Locator for the given selector.
        return this.page.locator(locator);
    }

    // common method to launch the application URL
    // async is used because Playwright page actions return Promises.
    // This allows us to use await so the method waits for navigation and assertions
    // to complete before continuing.
    //? : is used to make the title parameter optional, allowing the method to be called without providing a title.
    async launchApplication(url: string, title?: string): Promise<void> {
        // Use the Page instance to navigate to the specified URL.
        await this.page.goto(url);
        // Assert that the page title matches the expected title after navigation.
        if (title) {
            await expect(this.page).toHaveTitle(title);
        }
    }
    //common method to scroll to the element
    async scrollToElement(locator: string): Promise<void> {
        // Use the getElement method to retrieve the Locator for the specified selector.
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
    }

    // common method to click on the element
    async clickElement(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.click();
    }

    //common method to double click on the element
    async doubleClickElement(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.dblclick();
    }   

    //common method to right click on the element
    async rightClickElement(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.click({ button: "right" });
    }

    //common method to hover over the element
    async hoverOverElement(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.hover();
    }   

    //common method to perform force click on the element
    async forceClickElement(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.click({ force: true });
    }

    //common method to clear the text from the element
    async clearText(locator: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.clear();
    }

    //commom method to type text into the element
    async typeText(locator: string, text: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await this.clearText(locator);
        await element.fill(text);
    }

    //common method to get the text entered in the element  
    async getText(locator: string): Promise<string> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        return await element.inputValue();
    }

    //common method to select an option from the dropdown
    async selectOption(locator: string, option: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.selectOption(option);
    }

    //common method to get text of the element
    async getElementText(locator: string): Promise<string> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        // textContent() returns the text content of the element, or null if the element has no text content.
        return await element.textContent() || "";
    }

    //common method to get attribute value of the element
    async getElementAttribute(locator: string, attribute: string): Promise<string | null> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        // getAttribute() returns the value of the specified attribute, or null if the attribute does not exist.
        return await element.getAttribute(attribute);
    }

    //common method to upload file to the element
    async uploadFile(locator: string, filePath: string): Promise<void> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        await element.setInputFiles(filePath);
    }

    //common method to check if element is visible
    async isElementVisible(locator: string): Promise<boolean> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        return await element.isVisible();
    }

    //common method to check if element is enabled
    async isElementEnabled(locator: string): Promise<boolean> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        return await element.isEnabled();
    }

    //common method to verify element is disappeared
    async isElementDisappeared(locator: string): Promise<boolean> {
        const element = await this.getElement(locator);
        await element.scrollIntoViewIfNeeded();
        return await element.isHidden();
    }

    //common method to handle alert popup
    async handleAlert(action: "accept" | "dismiss" | "getText", textToEnter?: string): Promise<string | void> {
        this.page.on("dialog", async (dialog) => {
            if (action === "accept") {
                await dialog.accept(textToEnter);
            } else if (action === "dismiss") {
                await dialog.dismiss();
            } else if (action === "getText") {
                return await dialog.message();
            }
        });
    }

    //common method to take screenshot of the page
    async takeScreenshot(filePath: string): Promise<void> {
        await this.page.screenshot({ path: filePath });
    }   



}