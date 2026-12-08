/*
CSS :
Css will have many syntaxes :
1.id > When an element is having id attribute
Syntax : for id use #
page.locator('css syntax')
page.locator('#username')

2.class [Dont go with class]
To get group of elements, use class
Syntax : for class use .classname
page.locator('.form')

3.attribute syntax
[attributename='attributevalue']
tagname[attributename='attributevalue']
[id="username"]
*= =>check for contains
[id*="username"]
^= > Starts with
$= > ends with

//Relationship Locators 
parent > *

*/
import{test,expect} from '@playwright/test'
//CSS by using ID
test('CSS locator using ID',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.locator('#username').fill('Sneethi')
})

//CSS by using Class
test('CSS locator using Class',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    let carelements= await page.locator('.highlight').count()
    console.log(carelements)
})

//CSS by using Attribute
test('CSS locator using Attribute',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    await page.locator('[id="username"]').fill('ammu123')
})