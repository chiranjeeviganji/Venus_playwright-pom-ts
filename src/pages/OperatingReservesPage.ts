import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class OperatingReservesPage extends BasePage {

    // Main page locators
    private entity: Locator;
    private clickoperatingresrves: Locator;
    private addButton: Locator;

    // Frame locators
    // private parent_frame: FrameLocator;
    // private child_frame: FrameLocator;

    // Child frame locators
    private balancingAuthority: Locator;
    private Effective_Date: Locator;
    private End_Date: Locator;
    private Record_Type: Locator;
    private finaladd: Locator;
    private selectbalanauth:Locator;


    constructor(page: Page) {
        super(page);

        // Main page
        this.entity = this.page.locator("//a[text()=' Screens ']");
        this.clickoperatingresrves= this.page.locator("//a[text()=' Operating Reserves ']");
        this.addButton = this.page.locator("//button[text()='Import only Operating Reserves']//following::button[text()='+ Add']");

        // Frames
        // this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame = this.parent_frame.frameLocator("//iframe[@id='GB_frame']");

        // Inside frame
        this.balancingAuthority  = this.page.locator("//label[contains(text(),'Balancing Authority')]/following-sibling::*//input[@placeholder='Search or select...']");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");
                   this.Effective_Date = this.page.locator(" //label[text()='Effective Date: ']//following::input[@name='effectiveDate']");
        this.End_Date = this.page.locator("//label[text()='End Date:']//following::input[@name='endDate']");
        this.Record_Type = this.page.locator("//label[text()='Record Type:']//following::select[@name='recordType']");
        this.finaladd = this.page.locator("//button[text()='Add']");

    }

    // Main page actions

    async clickEntity() {
        await super.clickOnElement(this.entity);
         await super.clickOnElement(this.clickoperatingresrves);
    }

  
    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }

    // Frame actions

     async enterbalancingAuthority(balancingAuthority: string) {
        await super.enterValueAndClickOption(this.balancingAuthority, this.selectbalanauth, balancingAuthority );
    }

    async enter_Effective_Date(date: string) {
        await super.enterValueForInputElement(this.Effective_Date, date);
    }

    async enter_enddate(date: string) {
        await super.enterValueForInputElement(this.End_Date, date);
    }

    async select_Record_Type(recordType: string) {
        await super.selectGivenoptions(this.Record_Type, recordType);
    }

    async finalADD() {
        await super.clickOnElement(this.finaladd);
    }
}