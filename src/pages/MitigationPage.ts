import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class MitigationsPage extends BasePage {

    // Locators — main page
    private screens: Locator;
    private mitigation: Locator;
    private addButton: Locator;

    // Frame locators
   

    // Locators inside child frame
    private balancingAuthority: Locator;
    private mitigationNarrative: Locator;
    private effectiveDate: Locator;
    private endDate: Locator;
    private recordType: Locator;
    private finalAdd: Locator;
    private selectbalanauth:Locator;

    constructor(page: Page) {
        super(page);

        // Main page locators
        this.screens       = this.page.locator("//a[text()=' Screens ']");
        this.mitigation = this.page.locator("//a[text()=' Mitigations ']");
        this.addButton      = this.page.locator("//button[text()='Import only Mitigations']//following::button[text()='+ Add']");

        // Nested frame locators
        // this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame  = this.parent_frame.frameLocator("//iframe[@id='GB_frame']");

        // Locators inside child frame
        this.balancingAuthority  = this.page.locator("//label[contains(text(),'Balancing Authority')]/following-sibling::*//input[@placeholder='Search or select...']");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");
           

        this.mitigationNarrative = this.page.locator("//label[contains(.,'Mitigation Narrative')]//following::input[@name='mitigationNarrative']");
        this.effectiveDate       = this.page.locator("//label[contains(.,'Effective Date')]//following::input[@name='effectiveDate']");
        this.endDate             = this.page.locator("//label[text()='End Date:']//following-sibling::div//input[@placeholder='mm/dd/yyyy']");
        
        this.recordType          = this.page.locator("//label[contains(.,'Record Type')]//following::select[contains(@class,'mitigation-input')]");
        this.finalAdd            = this.page.locator("//button[text()='Add']");
    }

    // ── Main page actions ──────────────────────────────────────────

    async clickEntity() {
        await super.clickOnElement(this.screens);
        await super.clickOnElement(this.mitigation);
    }

   

    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }

    // ── Inside frame actions ───────────────────────────────────────

    async enterbalancingAuthority(balancingAuthority: string) {
        await super.enterValueAndClickOption(this.balancingAuthority, this.selectbalanauth, balancingAuthority );
        // await super.clickOnElement(this.selectbalanauth);
    }

    async enterMitigationNarrative(mitigationNarrative: string) {
        await super.enterValueForInputElement(this.mitigationNarrative, mitigationNarrative);
    }

    async enterEffectiveDate(effectiveDate: string) {
        await super.enterValueForInputElement(this.effectiveDate, effectiveDate);
    }

    async enterEndDate(endDate: string) {
        await super.enterValueForInputElement(this.endDate, endDate);
    }

  
    

    async selectRecordType(recordType: string) {
        await super.selectGivenoptions( this.recordType,recordType );
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.finalAdd);
    }
}