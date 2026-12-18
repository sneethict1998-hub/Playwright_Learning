/*
Timeouts means => Maximum amount of time playwright waits for an operation before throiwing timeout error

Default time is always there. It is 30secs
How you can change this default time =>Playwright.config, program level, command line

1. Test timeout => Maximum execution time for an entire test to execute
Changing default timeout => config file, test level (describle level), commandline

Commandline : npx playwright test --timeout=60000
Particular test : npx playwright test <filename> --timeout=60000

2. Expect timeout => Meant for assertions
Default wait for assertions is 5secs
Can change at program level, config level [But dont apply in global level, only if required]

3. Action Timeouts
It does'nt have any default timeout.
It will take test timeout as a default timeout
actions : click(), fill(), hover(), selectOption()
Can change in config level , program level
Not recommended to change






*/
import{test,expect,Locator} from '@playwright/test'
test.describe('SauceDemo Application',()=>{
    test.setTimeout(40_000)
test('Locator Assertions -Enabled and Visible',async({page})=>{
    //test.setTimeout(40_000) //test level timeout
    await page.waitForTimeout(31_000)
    await page.goto('https://www.saucedemo.com/')
    await expect(page.locator('#user-name')).toBeVisible({timeout:10000}) //assertionn time out in program level. Provide only where assertions is there
    await expect(page.locator('#password')).toBeVisible()
    await expect(page.locator('#login-button')).toBeVisible()
    await expect(page.locator('#login-button')).toBeEnabled()

})


test('Locator Assertions -toHaveText',async({page})=>{
    //Navigations
    await page.goto('https://www.saucedemo.com/')
    //Actions
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click({timeout:20000}) //Action timeout
    //Assertions
    await expect(page.locator('.title')).toHaveText('Products')

})

test('Locator Assertions -toHaveChecked',async({page})=>{
    //Navigations
    await page.goto('https://testautomationpractice.blogspot.com/')
    //Actions
    await page.locator('#monday').check()
    
    await page.locator('#monday').waitFor({state:'visible', timeout:10000}) //Soft wait
    //Assertions
    await expect(page.locator('#monday')).toBeChecked()

})

test('Page Assertions',async({page})=>{
    //Navigations
    await page.goto('https://www.saucedemo.com/')
    //Actions
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()
    //Assertions
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await page.getByText('Open Menu').click()
    await page.getByText('Logout').click()
    await expect(page).toHaveTitle('Swag Labs')
    //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html') => After logout check if the URL is correct or not

})
})