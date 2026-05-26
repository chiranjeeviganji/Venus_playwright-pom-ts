// ...existing code...
import { test as baseTest } from '@playwright/test';
 
import { getEnvConfig, EnvConfig } from '../utils/env';
import { BasePage } from '../pages/BasePage';
import { AddCompanyPage } from '../pages/CompanyPage';
import { AssetPage } from '../pages/AssetPage';
import {AddAuthPage} from '../pages/AuthorizationPage';

import { MitigationsPage } from '../pages/MitigationPage';  
import { SelfLimitationPage } from '../pages/LimitationsPage';
import { LoginPage } from '../pages/LoginPage';
import { AddCategoryStatus } from '../pages/Category_StatusEntity';
import { OperatingReservesPage } from '../pages/OperatingReservesPage';
import { EntityToEntityPage } from '../pages/EntityToEntityPage';
import { AddGeneratorAssets } from '../pages/GeneratorAssetsPage';
import { EntityToPPAPage } from '../pages/EntityToPPAPage';
import { EntityToVerticalAssetsPage } from '../pages/EntityToVerticalAssetsPage';
import { IPSSStudyPage } from '../pages/IPSSStudyPage';
import { IndicativeMSSPage } from '../pages/IndicativeMSSPage';
import { SandboxTestPage } from '../pages/SandboxTestPage';
import { MyProfilePage } from '../pages/Myprofilepage'; 
import { AccountPage } from '../pages/Accountpage';



 
 
type PageFixtures = {
 
  loginPage: LoginPage;
  config: EnvConfig;
   accountPage:AccountPage;
  addCompanyPage: AddCompanyPage;
  assetPage: AssetPage;
  addAuthPage: AddAuthPage;
  categoryStatusPage: AddCategoryStatus;
  mitigationsPage: MitigationsPage;
  selfLimitationPage: SelfLimitationPage;
  operatingReservesPage: OperatingReservesPage;
  entityToEntityPage: EntityToEntityPage;
  addGeneratorAssets: AddGeneratorAssets;
  entityToPPAPage: EntityToPPAPage;
  entityToVerticalAssetsPage: EntityToVerticalAssetsPage;
  ipssStudyPage: IPSSStudyPage;
  indicativeMSSPage: IndicativeMSSPage;
  sandboxTestPage: SandboxTestPage;
  myprofilepage: MyProfilePage;

};
 
export const test = baseTest.extend<PageFixtures>({
  config: async ({}, use) => {
    const cfg = getEnvConfig();
    await use(cfg);
  },
 
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
   accountPage: async ({ page }, use) => {
    const accountPage = new  AccountPage(page);
    await use(accountPage);
   },
 
addCompanyPage: async ({ page }, use) => {
    const addCompanyPage = new AddCompanyPage(page);
    await use(addCompanyPage);
  },
 
assetPage: async ({ page }, use) => {
    const assetPage = new AssetPage(page);
    await use(assetPage);
  },  
addAuthPage: async ({ page }, use) => {
    const addAuthPage = new AddAuthPage(page);
    await use(addAuthPage);
  },
categoryStatusPage: async ({ page }, use) => {
    const categoryStatusPage = new AddCategoryStatus(page);
    await use(categoryStatusPage);
  },
mitigationsPage: async ({ page }, use) => {
    const mitigationsPage = new MitigationsPage(page);
    await use(mitigationsPage);
  },
selfLimitationPage: async ({ page }, use) => {
    const selfLimitationPage = new SelfLimitationPage(page);
    await use(selfLimitationPage);
  },
  operatingReservesPage: async ({ page }, use) => {
  const operatingReservesPage = new OperatingReservesPage(page);
  await use(operatingReservesPage);
  },
entityToEntityPage: async ({ page }, use) => {
  const entityToEntityPage = new EntityToEntityPage(page);
  await use(entityToEntityPage);
  },

  addGeneratorAssets: async ({ page }, use) => {
  const addGeneratorAssets = new AddGeneratorAssets(page);
  await use(addGeneratorAssets);
},
 entityToPPAPage: async ({ page }, use) => {
  const entityToPPAPage = new EntityToPPAPage(page);
  await use(entityToPPAPage);
},
entityToVerticalAssetsPage: async ({ page }, use) => {
  const entityToVerticalAssetsPage = new EntityToVerticalAssetsPage(page);
  await use(entityToVerticalAssetsPage);
},
 ipssStudyPage: async ({ page }, use) => {
  const ipssStudyPage = new IPSSStudyPage(page);
  await use(ipssStudyPage);
},
indicativeMSSPage: async ({ page }, use) => {
  const indicativeMSSPage = new IndicativeMSSPage(page);
  await use(indicativeMSSPage);
},
sandboxTestPage: async ({ page }, use) => {
  const sandboxTestPage = new SandboxTestPage(page);
  await use(sandboxTestPage);
},
myprofilepage: async({ page },use)=>{
  const myprofilepage= new MyProfilePage(page);
  await use(myprofilepage);
}
 
});
 
// export expect for use in tests
export const expect = test.expect;
// ...existing code...
 