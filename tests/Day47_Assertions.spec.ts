/*
Different types of Assertions :
Synatx :
await expect(actual).matcher(expected)

1.Locator assertion
await expect(locator).toBeVisible()
await expect(loctaor).toBeHidden() => This is for Spinner
await expect(locator).toBeEnabled()
await expect(locator).toBeDisabled()
await expect(locator).toHaveText('') => Check for exact text
await expect(locator).toContainText('') => Check for partial text
await expect(locator).toHaveValue('') => Check if the text is entered or not
await expect(locator).toBeChecked() => Check if the checkboxes are checked
await expect(locator).toHaveCount(50) => Handling collection of elements
await expect(locator).toHaveAttribute(attributename,attributevalue) 
await expect(locator).toHaveCSS('color','rgb(255,0,0)') 
await expect(locator).toBeEditable() 

Assertion Library will take 5 secs

2.Page Assertions
toHaveURL()
toHaveTitle()
toHaveScreenshot() => Visible verification

Negative Assertions :
Put Not in front
await expect(locator).not.toBeEnabled()

3.Generic Assertions
Check price, value, count etc
Verifying the value




*/

import{test,expect,Locator} from '@playwright/test'
test('Locator Assertions -Enabled and Visible',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await expect(page.locator('#user-name')).toBeVisible()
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
    await page.locator('#login-button').click()
    //Assertions
    await expect(page.locator('.title')).toHaveText('Products')

})

test('Locator Assertions -toHaveChecked',async({page})=>{
    //Navigations
    await page.goto('https://testautomationpractice.blogspot.com/')
    //Actions
    await page.locator('#monday').check()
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

test('Generic Assertions',async({page})=>{
    //Navigations
    await page.goto('https://www.saucedemo.com/')
    //Actions
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()
    //Assertions
    let price=await page.locator('.inventory_item_price').first().innerText()
    console.log(price)
    expect(Number(price.replace('$',''))).toBe(29.99)

    //Scenario Based
    let allproducts=await page.locator('.inventory_item_name').allInnerTexts()
    console.log(allproducts)
    expect(allproducts).toContain('Sauce Labs Backpack')

    //Hardcoded 
    let allproducts2:string[]=
    [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]
    expect(allproducts2).toContain('Sauce Labs Onesie')

    let allproducts3=await page.locator('.inventory_item_name').allInnerTexts()
    expect(allproducts3).toHaveLength(6)
    expect(allproducts3.length>5).toBeTruthy()

})

test('Soft Assertions',async({page})=>{
    //For soft assertion if it fails one line, then it will move to another line,
    //but for hard assertion, if one line is failed it will fail fully
    expect.soft(30).toBe(40)
    expect.soft(30).toBeGreaterThan(50)
    expect.soft(15).toBeLessThan(50)
})