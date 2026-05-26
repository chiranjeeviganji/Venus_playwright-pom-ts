import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AddCompanyPage extends BasePage {

    // Locators — main page
    private clickcompany:Locator;
    private accountGroupDropdown: Locator;
    private addCompanyButton: Locator;

    // // Frame locators
    // private parent_frame: FrameLocator;
    // private child_frame: FrameLocator;

    // Locators inside child frame
    private CID: Locator;
    private Email: Locator;
    private companyName: Locator;
    private notes: Locator;
    private accountGroup: Locator;
    private contactPerson: Locator;
    private contactEmail: Locator;
    private billingPerson: Locator;
    private phone1: Locator;
    private billingEmail: Locator;
    private addButton: Locator;

    constructor(page: any) {
        super(page);

        // Main page locators
        this.clickcompany=this.page.locator("//a[contains(text(),'Company')]");
        this.accountGroupDropdown = this.page.locator("//label[contains(text(),'Account Group')]//following::select[1]");
        this.addCompanyButton     = this.page.locator("//button[contains(text(),'Add Company')]");

        // Nested frame locators
        // this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame  = this.parent_frame.frameLocator("//iframe[@id='MainContent_iframeCompanyDetails']");

        // Locators inside child frame
        this.CID           = this.page.locator("//label[contains(text(),'Company ID')]//following-sibling::input");
        this.Email         =  this.page.locator("//label[contains(text(),'FERC eReg Email')]//following::input[@placeholder='user@example.com']");
        this.companyName   = this.page.locator("//label[contains(text(),'Company Name')]//following::input[@placeholder='Company Name']");
        this.notes         =  this.page.locator("//label[text()='Notes:']//following::textarea");
        this.accountGroup  =  this.page.locator("//lable[@class='subpage']//td[text()='Account Group:']//following::select[@id='MainContent_cmbAccountGroup']");
        this.contactPerson = this.page.locator("//label[contains(text(),'Contact Person')]//following::input[1]");
        this.contactEmail  = this.page.locator("//label[text()='Contact Email: ']//following-sibling::input");
        this.billingPerson = this.page.locator("//label[text()='Billing Email:']//following-sibling::input");
        this.phone1        = this.page.locator("//label[contains(text(),'Phone 1')]//following-sibling::input");
        this.billingEmail  = this.page.locator("//label[contains(text(),'Billing Email')]//following-sibling::input");
        this.addButton     = this.page.locator("//button[contains(text(),'Save')]");
    }

    // ── Main page actions ──────────────────────────────────────────
    async clickCompany() {
        await super.clickOnElement(this.clickcompany);
        await this.page.reload();
    }
    async selectAccountGroupDropdown(value: string) {
        await this.accountGroupDropdown.selectOption({ label: value });
    }
    async clickAddCompany() {
        await super.clickOnElement(this.addCompanyButton);
    }

    // ── Inside frame actions ───────────────────────────────────────
    async enterCid(cid: string) {
        await super.enterValueForInputElement(this.CID, cid);
    }
    async enterEmail(email: string) {
        await super.enterValueForInputElement(this.Email, email);
    }
    async enterCompanyName(companyName: string) {
        await super.enterValueForInputElement(this.companyName, companyName);
    }
    async enterNotes(notes: string) {
        await super.enterValueForInputElement(this.notes, notes);
    }
    async enterContactPerson(contactPerson: string) {
        await super.enterValueForInputElement(this.contactPerson, contactPerson);
    }
    async enterContactEmail(contactEmail: string) {
        await super.enterValueForInputElement(this.contactEmail, contactEmail);
    }
    async enterBillingPerson(billingPerson: string) {
        await super.enterValueForInputElement(this.billingPerson, billingPerson);
    }
    async enterPhone1(phone1: string) {
        await super.enterValueForInputElement(this.phone1, phone1);
    }
    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }

   
}
