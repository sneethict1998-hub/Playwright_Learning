/*
Every element in a webpage =>webelement
HTML representation :
1. tagname

Different locators :
1.getByRole()
Most and recomended methods
It will identify elements by using ariarole and its accsessible name
Syntax :
page.getByRole(role,options)
eg :
page.getByRole('button',)
Role will define what type of element it is (button, textbox)
Options : accessible name =>by using this you can identufy particular element
3 places where we can get accessible name :
1. Text
    <button>login</button>
2. aria label
    <button aria-label='logout>xyz</button>
3. label
    <label for="username">Username:</label>

HTML => role :
button = Button
<a> = link
input/textarea => textbox
checkbox => checkbox
h1 to h6 => heading
image => img
select => listbox

2.getByText()
3.getByLabel()
4.getByPlaceHolder()
5.getByAltText()
6.getByTitle()
7.getByTestId()

Locator methods
8.Css
9.Xpath

autowaiting mechanism will resolve flaky tests
*/

import{test,expect} from '@playwright/test'
test('Locators : getByRole',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.getByRole('button',{name:'Primary Action',exact:true}).click() //autowaiting mechanism

    //Regular expression :
    //await page.getByRole('button',{name:'/Primary/'}).click()
    //Case insensitive
    //await page.getByRole('button',{name:'/primary/i'}).click()
    //Element with start
    //await page.getByRole('button',{name:'/^primary/'}).click()
    //Element ending with
    //await page.getByRole('button',{name:'/Action$/'}).click()
    //Checkboxes

    await page.getByRole('textbox',{name:'Username:'}).fill('Dev')

    await page.getByRole('link',{name:'Home',exact:true}).first().click()
})  