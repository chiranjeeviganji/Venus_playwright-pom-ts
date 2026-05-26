import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class IndicativeMSSPage extends BasePage {

    // Main page locators
    private screen: Locator;
    private clickmss: Locator;
    private addbutton: Locator;

    // Frames
    // private parentiframe: FrameLocator;
    // private child: FrameLocator;

    // Form locators
    private Study_Type: Locator;
    private Study_ReferenceID: Locator;
    private Study_EndYear: Locator;
    private Balancing_Authority: Locator;
    private selectbalanauth:Locator;
    private Scenario_Type: Locator;
    private final_add: Locator;

    constructor(page: Page) {
        super(page);

        // Main page
        this.screen = this.page.locator("//a[text()=' Screens ']");
        this.clickmss = this.page.locator("//a[text()=' Indicative MSS ']");
        this.addbutton = this.page.locator("//button[normalize-space()='+ Add']");

        // Frames
        // this.parentiframe = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        // this.child = this.parentiframe.frameLocator("//iframe[@id='GB_frame']");

        // Form locators
        this.Study_Type = this.page.locator("//label[contains(text(),'Study Type')]/parent::div//select");
        this.Study_ReferenceID = this.page.locator("//div[contains(@class,'form-field')]//label[normalize-space='Previous Study Reference ID:']/following-sibiling::select");

        this.Study_EndYear = this.page.locator("//label[contains(text(),'Study End Year')]/parent::div//input");
        this.Balancing_Authority = this.page.locator("//label[contains(text(),'Study Area Balancing Authority')]/parent::div//input");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");

        this.Scenario_Type =this.page.locator("//label[contains(text(),'Scenario Type:*')]//following::select");
        this.final_add = this.page.locator("//button[text()='Add']");
    }

    // Main page actions

    async clickMssScreen() {
        await super.clickOnElement(this.screen);
         await super.clickOnElement(this.clickmss);
    }

 

    async clickAddButton() {
        await super.clickOnElement(this.addbutton);
    }

    // Frame actions

    async selectStudyType(type: string) {
        await super.selectGivenoptions(this.Study_Type, type);
    }

    async selectStudyReferenceID(id: string) {
        await super.selectGivenoptions(this.Study_ReferenceID, id);
    }

    async enterStudyEndYear(year: string) {
        await super.enterValueForInputElement(this.Study_EndYear, year);
    }

    async enterBalancingAuthority(balancingAuthority: string) {
        await super.enterValueAndClickOption(this.Balancing_Authority, this.selectbalanauth, balancingAuthority );
    }

    async selectScenarioType(type: string) {
        await super.selectGivenoptions(this.Scenario_Type, type);
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.final_add);
    }
}