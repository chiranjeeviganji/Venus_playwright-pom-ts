import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    constructor(page: any) {
        super(page);
        this.usernameInput = this.page.locator("//label[text()=' Email Address ']//following::input[@id='email']");
        this.passwordInput = this.page.locator("//label[text()=' Password ']//following::input[@id='password']");
        this.loginButton = this.page.locator("//button[text()=' Sign In ' ]");
    }
    async enterUsername(username: string) {
        await super.enterValueForInputElement(this.usernameInput, username);
    }

    async enterPassword(password: string) {
        await super.enterValueForInputElement(this.passwordInput, password);
    }

    async clickLoginButton() {
        await super.waitForListOfElementsToBeVisibleOrHidden([this.loginButton], { state: BasePage.ElementState.VISIBLE });
        await super.clickOnElement(this.loginButton);
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    
}