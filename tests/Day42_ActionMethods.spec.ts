/*
1.click() =>To click an element. It also has options
2.dblclick() =>By using this we can perform doubleclick
3.fill() =>To enter text in input fields
4.type()/pressSequentially() => Enter text character by character, then use type
5.press() =>Used to press keyboard keys
6.check() => This is for checkboxes. It will select a checkbox
7.uncheck() =>This automatically unchecks the checkbox
8.selectoption => Used for dropdowns and used to select particular option
9.hover() => Used to get options when mouse is hovered
10.focus() => Keyboard focus. This will run in background
11.blur() => Highlight and then perform action
12.setinputFiles() => To upload files from system
13.dragTo() => To drag and drop
14.scrollIntoViewIfNeeded() => Scroll to see the given element

*/
import{test,expect} from '@playwright/test'
test('Method',async({page})=>{
    await page.goto('https://sauce-demo.myshopify.com/')
    await page.getByText('Log In').click()
    //await page.getByText('Log In').click({button:'left',force:true,timeout:6000}) //options can be also given 
    await page.locator('[id="customer_email"]').fill('ammusnee@gmail.com')
    await page.locator('[id="customer_email"]').focus()
    await page.locator('[id="customer_email"]').press('Tab')
    //await page.getByText('Primary Action').dblclick()
    //await page.getByPlaceholder('Enter Name').fill('Sneethi')
    await page.locator('[id="customer_password"]').type('ammusnee')
    await page.locator('[value="Sign In"]').blur()
    await page.locator('[value="Sign In"]').click()

})
test('Dropdown set',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#country').selectOption({label:'Japan'})
    await page.getByText('Point Me').hover()
   // await page.getByText('Drag me to my target').dragTo(page.getByText('Dropped!'))
   await page.getByText('Download Files',{exact:true}).scrollIntoViewIfNeeded()
   await page.getByText('Download Files',{exact:true}).click()
})