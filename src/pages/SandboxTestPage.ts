import { Locator, FrameLocator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SandboxTestPage extends BasePage {

    // Main page locators
    private entity: Locator;
    private testFERC: Locator;
    private filings: Locator;

    // Frames
    private parent_frame: FrameLocator;
    private child_frame: FrameLocator;

    // Form locators
    private selectAll: Locator;
    private unselectAll: Locator;
    private mbrOperating: Locator;
    private mbrSelfLimitation: Locator;
    private entitiesToGenAssets: Locator;
    private entitiesToVerticalAssets: Locator;
    private sandbox: Locator;
    private close: Locator;

    constructor(page: Page) {
        super(page);

        // Main page
        this.entity = this.page.locator("//a[text()='Entities']");
        this.testFERC = this.page.locator("//a[@id='MainContent_ctlEntity_lnkSand']");
        this.filings = this.page.locator("//a[@id='ctl09_lnktopmenuFil']");
 
        // Frames
        this.parent_frame = this.page.frameLocator("//iframe[@src='/greybox/loader_frame.html?s=0']");
        this.child_frame = this.parent_frame.frameLocator("//iframe[@src='https://mbr2.ferctariff.com/Entity/FilingAdd.aspx?sand=1']");

        // Checkboxes
        this.selectAll = this.child_frame.locator("//td[text()='Select/Unselect ALL:']//following::input[@id='MainContent_chkALL']");
        this.unselectAll = this.child_frame.locator("//td[text()='Select/Unselect ALL:']//following::input[@id='MainContent_chkALL']");
        this.mbrOperating = this.child_frame.locator("//td[text()='Include MBR Operating Reserves:']//following::input[@id='MainContent_chkIncOR']");
        this.mbrSelfLimitation = this.child_frame.locator("//td[text()='Include MBR Self Limitation:']//following::input[@id='MainContent_chkIncSL']");
        this.entitiesToGenAssets = this.child_frame.locator("//td[text()='Include Entities to Gen Assets:']//following::input[@id='MainContent_chkIncEtoGen']");
        this.entitiesToVerticalAssets = this.child_frame.locator("//td[text()='Include Entities to Vertical Assets:']//following::input[@id='MainContent_chkIncEtoVA']");

        // Buttons
        this.sandbox = this.child_frame.locator("//input[@id='MainContent_btnSave']");
        this.close = this.page.locator("//span[text()='Close']");
    }

    // Main actions

    async clickEntity() {
        await super.clickOnElement(this.entity);
    }

    async clickTestFERC() {
        await super.clickOnElement(this.testFERC);
    }

    // Frame actions

    async clickSelectAll() {
        await super.clickOnElement(this.selectAll);
    }

    async clickUnselectAll() {
        await super.clickOnElement(this.unselectAll);
    }

    async clickMBROperating() {
        await super.clickOnElement(this.mbrOperating);
    }

    async clickMBRSelfLimitation() {
        await super.clickOnElement(this.mbrSelfLimitation);
    }

    async clickEntitiesToGenAssets() {
        await super.clickOnElement(this.entitiesToGenAssets);
    }

    async clickEntitiesToVerticalAssets() {
        await super.clickOnElement(this.entitiesToVerticalAssets);
    }

    async clickSandboxSave() {
        await super.clickOnElement(this.sandbox);
    }

    async clickClose() {
        await super.clickOnElement(this.close);
    }

    async clickFilings() {
        await super.clickOnElement(this.filings);
    }
}