import test, {page, expect} from '@playwright/test'

test('Login page',async ({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    
})