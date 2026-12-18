/*
Dropdowns : used to select one option from available multiple options

1. Identity a dropdown
2. Select an option 
    a.selectOption =>value,label,index

Normal HTML Dropdown :
Have select tag followed with options
Customer dropdown :
Have div tag followed by Ul,Li,spac

*/
import{test,expect} from '@playwright/test'
test('Normal DropDown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#country').selectOption('germany')
//  await page.locator('#country').selectOption({value:'germany'}) => By using value as option
//  await page.locator('#country').selectOption({label:'Germany'}) => By using label visible text
    //await page.locator('#country').selectOption({index:5}) // => By using index
    

})

test('Normal DropDown - Getting all options',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    console.log(await page.locator('#country option').allInnerTexts()) //fetch all options, #country option => This is child relationship <space>option in CSS or use >option

})

test('Normal DropDown - Validations',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#country').selectOption({label:'Australia'})
    console.log(await page.locator('#country').inputValue())
    await expect(page.locator('#country')).toHaveValue('australia')
})

test('Normal DropDown - Sorting',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let actualoption=await page.locator('#country option').allInnerTexts()//fetch all options
    let sortedoption=[...actualoption].sort((a,b)=>a.localeCompare(b))
    expect(actualoption).toEqual(sortedoption)

})

test('Normal DropDown - Validations2',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let dropdown=await page.locator('#country')
    let alloptions=await dropdown.getByRole('option').allTextContents()
    let countofoptions=alloptions.length
    let count=await dropdown.getByRole('option').count()
    let expectedOptions=[
        "India",
        "United States",
        "Japan"
    ]
})

/*
Identity a dropdown =>Click on it > It will display the option
To identity an option and click on it

*/