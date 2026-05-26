import { Locator, Page } from "@playwright/test";

import { BasePage } from "./BasePage";
 
export class AccountPage extends BasePage {
 
    // Locators

    private account: Locator;

    private updateAccount: Locator;

    private accountName: Locator;

    private contactPerson: Locator;

    private email: Locator;

    private save: Locator;
 
    constructor(page: Page) {

        super(page);
 
        this.account = this.page.locator("//a[text()='Account']");

        this.updateAccount = this.page.locator("//button[text()='Update Account']");
 
        this.accountName = this.page.locator("//label[text()='Account Name: ']//following::input[@placeholder='Venus Tech']");
 
        // ✅ FIXED xpath (your code had syntax error)

        this.contactPerson = this.page.locator("//label[text()='Contact Person: ']//following::input[@placeholder='Van Muithineni']");
 
        this.email = this.page.locator("//label[text()='Email: ']//following::input[@placeholder='contact@venustechllc.com']");

        this.save = this.page.locator("//button[text()='Save']");

    }
 
    // Actions
 
    async clickAccount() {

        await super.clickOnElement(this.account);

    }
 
    async clickUpdateAccount() {

        await super.clickOnElement(this.updateAccount);

    }
 
    async enterAccountName(value: string) {

        await super.enterValueForInputElement(this.accountName, value);

    }
 
    async enterContactPerson(value: string) {

        await super.enterValueForInputElement(this.contactPerson, value);

    }
 
    async enterEmail(value: string) {

        await super.enterValueForInputElement(this.email, value);

    }
 
    async clickSave() {

        await super.clickOnElement(this.save);

    }

}
 