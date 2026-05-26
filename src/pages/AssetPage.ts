import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AssetPage extends BasePage {

    // Locators — main page
    private assetButton: Locator;
    private addAssetButton: Locator;

    

    // Locators inside child frame
    private genCode: Locator;
    private genName: Locator;
    private country: Locator;
    private state: Locator;
    private capacity: Locator;
    private month: Locator;
    private year: Locator;
    private addButton: Locator;

    constructor(page: Page) {
        super(page);

        // Main page locators
        this.assetButton    = this.page.locator("//a[text()='Assets']");
        this.addAssetButton = this.page.locator("//button[text()='Add Asset']");

        

        // Locators inside child frame
        this.genCode  = this.page.locator("//label[text()='Gen Code:']//following-sibling::input[@placeholder='Enter Gen Code']");
        this.genName  = this.page.locator("//label[text()='Gen Name: ']//following::input[@placeholder='Enter Generator Name']");
        this.country  = this.page.locator("//label[text()='country: ']//following::select[1]");
        this.state    =  this.page.locator("//label[text()='State: ']//following::input[@placeholder='Enter State (e.g. AZ)']");
        this.capacity =  this.page.locator("//label[text()='Nameplate Capacity MW: ']//following::input[@placeholder='0.0000']");
        this.month    =  this.page.locator("//label[text()='Operating Month: ']//following::select");
        this.year     =  this.page.locator("//label[text()='Operating Year: ']//following::input[@placeholder='YYYY']");
        this.addButton =  this.page.locator("//button[text()='Add']");
    }

    // ── Main page actions ──────────────────────────────────────────

    async clickAsset() {
        await super.clickOnElement(this.assetButton);
    }

    async clickAddAsset() {
        await super.clickOnElement(this.addAssetButton);
    }

    // ── Inside frame actions ───────────────────────────────────────

    async enterGenCode(genCode: string) {
        await super.enterValueForInputElement(this.genCode, genCode);
    }

    async enterGenName(genName: string) {
        await super.enterValueForInputElement(this.genName, genName);
    }

    async selectCountry(country: string) {
        await this.country.selectOption({ label: country });
    }

    async selectState(state: string) {
         await super.enterValueForInputElement(this.state, state);
    }

    async enterCapacity(capacity: string) {
        await super.enterValueForInputElement(this.capacity, capacity);
    }

    async selectMonth(month: string) {
        await this.month.selectOption({ label: month });
    }

    async enterYear(year: string) {
        await super.enterValueForInputElement(this.year, year);
    }

    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }
}
