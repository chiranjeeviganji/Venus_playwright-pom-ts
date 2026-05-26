import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
 
export class MyProfilePage extends BasePage {
 
    // Locators
    private myprofile: Locator;
    private updateprofile: Locator;
    private firstname: Locator;
    private lastname: Locator;
    private mobilephone: Locator;
    private workphone: Locator;
    private update: Locator;
 
    constructor(page: Page) {
        super(page);
 
        this.myprofile = this.page.locator("//a[text()='My Profile']");
        this.updateprofile = this.page.locator("//button[text()='Update Profile']");
       
        this.firstname = this.page.locator("//label[text()='First Name : ']//following-sibling::input");
        this.lastname = this.page.locator("//label[text()='Last Name : ']//following-sibling::input");
        this.mobilephone = this.page.locator("//label[text()='Mobile Phone :']//following-sibling::input");
        this.workphone = this.page.locator("//label[text()='Work Phone :']//following-sibling::input");
 
        // ✅ fixed xpath (your code lo incomplete undi)
        this.update = this.page.locator("//button[normalize-space()='Update']");
    }
 
    // Actions
 
    async clickMyProfile() {
        await super.clickOnElement(this.myprofile);
    }
 
    async clickUpdateProfile() {
        await super.clickOnElement(this.updateprofile);
    }
 
    async enterFirstName(value: string) {
        await super.enterValueForInputElement(this.firstname, value);
    }
 
    async clearFirstName() {
        await this.firstname.clear();
    }
 
    async enterLastName(value: string) {
        await super.enterValueForInputElement(this.lastname, value);
    }
 
    async enterMobilePhone(value: string) {
        await super.enterValueForInputElement(this.mobilephone, value);
    }
 
    async enterWorkPhone(value: string) {
        await super.enterValueForInputElement(this.workphone, value);
    }
 
    async clickUpdate() {
        await super.clickOnElement(this.update);
    }
}
 