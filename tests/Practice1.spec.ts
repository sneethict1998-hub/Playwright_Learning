import{test,expect}from '@playwright/test'
test('Automating forms',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByRole('link',{name:'Home',exact:true}).first().click()
    await page.getByPlaceholder('Enter Name').fill('Sneethi')
    await page.getByPlaceholder('Enter EMail').fill('ammusnee@gmail.com')
    await page.getByPlaceholder('Enter Phone').fill('9655787889')
    await page.locator('[id="textarea"]').fill('Kannur')
    await page.locator('[id="female"]').click()
    await page.locator('[id="tuesday"]').click()
    await page.locator('#colors > option:nth-child(2)').click()
    await page.locator('#animals > option:nth-child(2)').click()
    await page.locator('#datepicker').click()
    await page.locator('#ui-datepicker-div > table > tbody > tr:nth-child(1) > td.ui-datepicker-days-cell-over.ui-datepicker-today > a').click()
    await page.getByRole('button',{name:'Submit',exact:true}).first().click()

})