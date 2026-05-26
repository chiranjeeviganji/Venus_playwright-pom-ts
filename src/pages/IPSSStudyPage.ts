import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class IPSSStudyPage extends BasePage {

    // Main page locators
    private screen: Locator;
    private indicativepss: Locator;
    private addbutton: Locator;

  

    // Form locators
    private Study_Type: Locator;
    private Study_End_Year: Locator;
    private Study_area_balancing: Locator;
    private selectbalanauth:Locator;
    private Scenario_Type: Locator;
    private Add: Locator;

    constructor(page: Page) {
        super(page);

        // Main page
        this.screen = this.page.locator("//a[@id='ctl09_lnktopmenuSec']");
        this.indicativepss = this.page.locator("//a[@id='MainContent_ctlEntity_lnkFERC']//following::select[@name='ctl00$MainContent$ctlEntity$cmbEntity']");
        this.addbutton = this.page.locator("//input[@name='ctl00$MainContent$btnFERCImport']//following::a[@id='MainContent_lnkAdd']");

       

        // Form fields
        this.Study_Type = this.page.locator("//td[text()='Study Type:']//following::select[@name='ctl00$MainContent$cmbStudyType']");
        this.Study_End_Year = this.page.locator("//td[text()='Study End Year#:']//following::input[@id='MainContent_txtYear']");
        this.Study_area_balancing = this.page.locator("//td[text()='Study Area Balancing Authority:']//following::select[@id='MainContent_cmbbaa']");
        this.selectbalanauth=this.page.locator("//div[text()='AEC']//following::div[text()='Alabama Electric Cooperative, Inc.']");

        this.Scenario_Type = this.page.locator("//td[text()='Scenario Type:']//following::select[@id='MainContent_cmbSenType']");
        this.Add = this.page.locator("//input[@id='MainContent_btnAdd']");
    }

    // Main page actions

    async clickEntity() {
        await super.clickOnElement(this.screen);
         await super.clickOnElement(this.indicativepss);

    }

   

    async clickAddButton() {
        await super.clickOnElement(this.addbutton);
    }

    // Frame actions

    async selectStudyType(type: string) {
        await super.selectGivenoptions(this.Study_Type, type);
    }

    async enterStudyEndYear(year: string) {
        await super.enterValueForInputElement(this.Study_End_Year, year);
    }

    async selectStudyAreaBalancingAuthority(balancingAuthority: string) {
        await super.enterValueAndClickOption(this.Study_area_balancing, this.selectbalanauth, balancingAuthority );

    }

    async selectScenarioType(type: string) {
        await super.selectGivenoptions(this.Scenario_Type, type);
    }

    async clickFinalAdd() {
        await super.clickOnElement(this.Add);
    }
}