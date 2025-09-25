import { test as base, BrowserContext, Page } from '@playwright/test';

type MyFixtures = {
  page: Page;
  context: BrowserContext;
};

export const test = base.extend<MyFixtures>({});
export const expect = test.expect;