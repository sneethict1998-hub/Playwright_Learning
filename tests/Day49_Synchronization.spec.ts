/*
Synchronization => Sync between automation tool and application

Synchronization  Types :
1.Autowaiting
    a.Actionability checks (All actions like click, fill,hover etc)
    b.Auto retrying assertions =>await expect*page.locator().tobeVisible())
        If element is not visible, it will retry again
    
2.Explicit waiting
    a.Element based waits
        Will use waitFor. Will apply on Locator
        Syntax : await page.locator().waitFor({state:'Visible',timeout:10000})
        Attached => If element is present in DOM
        Detached => Removed from DOM
        Visible => Visible in a webpage
        Hidden => Will show in DOM, but won't display in webpage
        
    b.Navigation based waits or page load synchronization
        a.await page.waitForPageLoadState()
            enter username, pass and click login button
            page.waitForLoadState('load')
        b.await page.waitForURL()
            page.waitForURL('<newurl>')

    c.Network based waits
    d.Event based waits

Errors which can occurs without synchronization:
Timeout errors
Assertions failures
Flaky tests





*/
import{test,expect,Locator} from '@playwright/test'
test('Synchronization',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('load')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()
    await page.waitForURL('https://www.saucedemo.com/inventory.html',{timeout:30000})

    //Difference
    //isVisible does'nt have any auto retrying. Only for validation
    await page.locator('#login-button').isVisible() 

    //It will wait for auto retrying. 
    await page.locator('#login-button').waitFor({state:'visible'}) //Mainly for synchronization
    await expect(page.locator('#login-button')).toBeVisible() 


})