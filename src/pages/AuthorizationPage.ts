import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AddAuthPage extends BasePage {

    // Locators — main page
    private selector: Locator;
    private authorization: Locator;

    private add: Locator;

    // Frame locators
    // private parent_frame: FrameLocator;
    // private child_frame: FrameLocator;

    // Locators inside child frame
    private authDoc: Locator;
    private effectiveDate: Locator;
    private cancellationDoc: Locator;
    private endDate: Locator;
    private record: Locator;
    private addAuth: Locator;

    constructor(page: Page) {
        super(page);

        // Main page locators
        this.selector= this.page.locator("//a[text()=' Screens ']");
        this.authorization=this.page.locator("//a[text()=' Authorization ']")
        this.add      = this.page.locator("//button[text()='Import only Authorization']//following::button[text()='+ Add']");

       
        this.authDoc         = this.page.locator("//label[text()='Auth Docker:*']//following-sibling::input");
        this.effectiveDate   = this.page.locator("//label[text()='Auth Effective Date:*']//following-sibling::div//input[1]");
        this.cancellationDoc = this.page.locator("//label[text()='Cancellation Docker:']//following-sibling::input");
        this.endDate         = this.page.locator("//label[text()='Cancellation Effective Date:']//following::div/input[@placeholder='mm/dd/yyyy']");
        this.record          = this.page.locator("//label[text()='Record Type:*']//following::select");
        this.addAuth         = this.page.locator("//button[text()='Add']");
    }
    

    // ── Main page actions ──────────────────────────────────────────

    async clickauthorization() {
        await super.clickOnElement(this.selector);
        await super.clickOnElement(this.authorization);
    }

    async clickAdd() {
        await super.clickOnElement(this.add);
    }

    // ── Inside frame actions ───────────────────────────────────────

    async enterAuthDocket(authDocket: string) {
        await super.enterValueForInputElement(this.authDoc, authDocket);
    }

    async enterEffectiveDate(effectiveDate: string) {
        await super.enterValueForInputElement(this.effectiveDate, effectiveDate);
    }

    async enterCancellationDocket(cancellationDoc: string) {
        await super.enterValueForInputElement(this.cancellationDoc, cancellationDoc);
    }

    async enterEndDate(endDate: string) {
        await super.enterValueForInputElement(this.endDate, endDate);
    }

    async selectRecordType(recordType: string) {
        await this.record.selectOption({ label: recordType });
    }

    async clickAddAuth() {
        await super.clickOnElement(this.addAuth);
    }
}