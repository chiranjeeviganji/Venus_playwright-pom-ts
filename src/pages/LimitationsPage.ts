import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SelfLimitationPage extends BasePage {

    // Locators — main page
    private screen: Locator;
    private clicklimitation: Locator;
    private addButton: Locator;

    // Frame locators
  

    // Locators inside child frame
    private region: Locator;
    private balancingAuthority: Locator;
    private effectiveDate: Locator;
    private endDate: Locator;
    private recordType: Locator;
    private selectbalanauth:Locator;

    
    private add: Locator;

    constructor(page: Page) {
        super(page);

        this.screen = this.page.locator("//a[text()=' Screens ']");
        this.clicklimitation = this.page.locator("//a[text()=' Self Limitations ']");
        this.addButton      = this.page.locator("//button[text()='+ Add']");
 
        
 
        // Locators inside child frame
        this.region             = this.page.locator("//label[contains(text(),'Region')]/following-sibling::div//select");
        this.balancingAuthority  = this.page.locator("//label[contains(text(),'Balancing Authority')]/following-sibling::*//input[@placeholder='Search or select...']");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");
           
        this.effectiveDate      = this.page.locator("//input[@name='effectiveDate']");
        this.endDate            = this.page.locator("//input[@name='endDate']");
        this.recordType         = this.page.locator("//label[contains(text(),'Record Type')]/following-sibling::div//select[@class='form-input ng-untouched ng-pristine ng-valid']");
 
        // this.record             = this.page.locator("//td[text()='Record Type:']");
        this.add                = this.page.locator("//button[text()='Add']");


    }

    // ── Main page actions ──────────────────────────────────────────

    async clickEntity() {
        await super.clickOnElement(this.screen);
        await super.clickOnElement(this.clicklimitation);
    }

    

    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }

    // ── Inside frame actions ───────────────────────────────────────

    async selectRegion(region: string) {
        await super.selectGivenoptions(this.region, region);
    }

   async enterbalancingAuthority(balancingAuthority: string) {
        await super.enterValueAndClickOption(this.balancingAuthority, this.selectbalanauth, balancingAuthority );
    }

    async enterEffectiveDate(effectiveDate: string) {
        await this.effectiveDate.clear();
        await super.enterValueForInputElement(this.effectiveDate,effectiveDate);
    }

    async enterEndDate(endDate: string) {
       
        await super.enterValueForInputElement(this.endDate,endDate);
    }

    

    async selectRecordType(recordType: string) {
      
      await super.selectGivenoptions(this.recordType, recordType);

    }

    async clickFinalAdd() {
        await super.clickOnElement(this.add);
    }
}