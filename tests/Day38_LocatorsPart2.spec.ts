/*
getByText() : This is associated with text of the webelement
Syntax :
page.getByText('Home')

getByLabel() : mainly used for form elements (form fields)
want to identify field by using label

getByPlaceholder() : it will take placeholder attributes
We can use this locator if element has placeholder attributes
It will be generally there for input fields

getByAltText() : Mainly used for images
Which is having Alt attribute

getByTitle() : used for any elements which is having title attributes

getByTestId() : These are attributes which are exposed by developers for testers to do automation

*/
import{test,expect} from '@playwright/test'
//getByText
test('getByText locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByText('Submit Form').isVisible()
})

//getByLabel()
test('getByLabel locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByLabel('Email Address:').fill('ammusnee@gmail.com')
})

//getByPlaceholder()
test('getByPlaceHolder locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByPlaceholder('Enter your full name').fill('Sneethi C T')
})

//getByAltText() 
test('getByAltText locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByAltText('logo image').isVisible()
})

//getByTitle()
test('getByTitle locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByTitle('Home page link').isVisible()
})

//getByTestId()
test('getByTestId locator',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByTestId('edit-profile-btn').click()
})