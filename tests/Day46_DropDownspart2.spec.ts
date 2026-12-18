/*
Multi Select dropdowns :




*/
import{test,expect,Locator} from '@playwright/test'
test('MultiSelect Dropdowns',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
   // await page.locator('#colors').selectOption(['Red','Blue'])
   await multiSelectDropdown(page.locator('#colors'),['Red','Blue'])
    console.log(await page.locator('#colors option:checked').allInnerTexts())
})
async function multiSelectDropdown(locator:Locator,options:string[]):Promise<void>
{
    await locator.selectOption(options)
}

test('BootStrap Dropdowns',async({page})=>{
    await page.goto('https://coreui.io/bootstrap/docs/forms/multi-select/')
    await page.locator('#search-ms1').click()
    let option=page.locator('#ms1-listbox').getByRole('option',{name:'Angular',exact:true})
    await option.click()
    await expect(option).toHaveAttribute('aria-selected',"true")

})

test('Searchable Dropdowns',async({page})=>{
    await page.goto('https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/')
    await page.locator('#country +span').click()
    await page.locator('span > .select2-search__field').fill('India')
    await page.locator('#select2-country-results >li').filter({hasText:'India'}).click()

})

test('Auto Suggestion Dropdowns',async({page})=>{
    await page.goto('https://www.google.com/')
    await page.locator('#ti6dpd').fill('Playwright')
    //await page.locator('.G43f7e >li')
    await page.getByRole('listbox').getByText('playwright',{exact:true}).click()

})

test('Dynamic Dropdowns',async({page})=>{
    await page.goto('https://www.redbus.in/')
    let from= page.locator('#srcinput')
    let to= page.locator('#destinput')
    let suggestionlist=page.locator('[aria-label="Search suggestions list"]')
    await from.fill('Bengaluru')
    await suggestionlist.getByText('Majestic (Kempegowda Bus Station)',{exact:true}).click()
    await to.fill('Kannur')
    await suggestionlist.getByText('City Center',{exact:true}).click()
    await expect(from).toHaveValue('Ammu')
    await expect(to).toHaveValue('Kannur')
})