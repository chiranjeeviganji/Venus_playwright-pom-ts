import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class EntityToEntityPage extends BasePage {

    // Main page locators
    private screen: Locator;
    private clickentitytoentity: Locator;
    private addButton: Locator;

    // Frames
    // private parent_frame: FrameLocator;
    // private child_frame: FrameLocator;

    // Form locators inside frame
    private reportable_type: Locator;
    private id: Locator;
    private docket: Locator;
    private utilityid: Locator;
    private utilityidtype: Locator;
    private startdate: Locator;
    private enddate: Locator;
    private recordtype: Locator;
    private add1: Locator;
    private reset: Locator;
    private cancel: Locator;

    constructor(page: Page) {
        super(page);

        // Main page
        this.screen= this.page.locator("//a[text()=' Screens ']");
        this.clickentitytoentity = this.page.locator("//a[text()=' Entities to Entities ']");
        this.addButton = this.page.locator("//button[text()='Import only Entities to Entities']//following::button[text()='+ Add']");

        // Frames
        // this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child_frame = this.parent_frame.frameLocator("//iframe[@src='https://mbr2.ferctariff.com/Entity/EtoEAdd.aspx']");

        // Form fields
        this.reportable_type =  this.page.locator("//label[text()='Reportable Entity Type: ']//following-sibling::select");
        this.id =  this.page.locator("//label[text()='Reportable Entity ID: ']//following-sibling::input");
        this.docket =  this.page.locator("//label[text()='Blanket Auth Docket#:']//following-sibling::input");
        this.utilityid =  this.page.locator("//label[text()='Utility Id:']//following-sibling::input");
        this.utilityidtype =  this.page.locator("//label[text()='Utility Id Type:']//following-sibling::select");
        this.startdate =  this.page.locator("//label[text()='Relationship Start Date: ']//following-sibling::div//input[1]");
        this.enddate =  this.page.locator("//label[text()='Relationship End Date:']//following-sibling::div/input[@name='relationshipEndDate']");
        this.recordtype =  this.page.locator("//label[text()='Record Type: ']//following-sibling::select");
        this.add1 =  this.page.locator("//button[text()='Add']");
        this.reset =  this.page.locator("//button[text()='Reset']");
        this.cancel = this.page.locator("//button[text()='Cancel']");
    }

    // Main page actions

    async clickEntityToEntity() {
        await super.clickOnElement(this.screen);
        await super.clickOnElement(this.clickentitytoentity);
    }

   

    async clickAddButton() {
        await super.clickOnElement(this.addButton);
    }

    // Frame actions

    async select_Reportable_Type(type: string) {
        await super.selectGivenoptions(this.reportable_type, type);
    }

    async enter_Entity_ID(id: string) {
        await super.enterValueForInputElement(this.id, id);
    }

    async enter_Docket(docket: string) {
        await super.enterValueForInputElement(this.docket, docket);
    }

    async enter_Utility_ID(utilityid: string) {
        await super.enterValueForInputElement(this.utilityid, utilityid);
    }

    async select_Utility_ID_Type(type: string) {
        await super.selectGivenoptions(this.utilityidtype, type);
    }

    async enter_Start_Date(date: string) {
        await super.enterValueForInputElement(this.startdate, date);
    }

    async enter_End_Date(date: string) {
        await super.enterValueForInputElement(this.enddate, date);
    }

    async select_Record_Type(type: string) {
        await super.selectGivenoptions(this.recordtype, type);
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.add1);
    }
}