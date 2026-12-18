/*
Checkbox will do multiple selection
RadioButton will select only one 
Checboxes :
<input
type=checkbox

Radiobutton :
type=radio

Identification Techniques :
1.getByRole
2.getByLabel
3.CSS
4.Xpath
5.getByTestID

Operations :
Checkboxes :
check()
uncheck()
click() //dont use this
checked()
unchecked()

Radiobutton:
check()
click() //dont use much


*/
import{test,expect} from '@playwright/test'
test('Checkboxes',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByRole('checkbox',{name:'Tuesday'}).check()
    await page.getByRole('checkbox',{name:'Sunday'}).check()
})

/*async clickCheckbox(name:string){
    await pageXOffset.getByRole('checkbox'),{name:name})
}

*/

test('Radiobuttons',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByRole('radio',{name:'Female'}).check()
})