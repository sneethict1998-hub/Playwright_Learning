/*
tagname.classname
#id.class

[id="username"] //= is exact match
[id^="username"] //Starts with
[id$="username"] //ends with
[id*="username"] //contains

Relationship Locators :
1.Descendant > Child childrens 
Identiy an element and give space

2.Child
Identity only children use arrow (>)
eg :
[class="form-group"] >label

3. Adjacent siblings 
To identify sibling, use + symbol
eg : [for="email"] + input

4. Following siblings
To identify all the following siblings use ~ symbol
eg : [class="form-group"] ~ div


First child
currentnode:tagname:first-child
Last child 
currentnode:tagname:last-child
nth child 
currentnode:tagname:nth-child(<index>)

CSS can only move forward, it can't go back once moved
*/

import{test,expect} from '@playwright/test'
test('CSS locator with Filtering',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
    console.log(await page.locator('td:text("Selenium")').count())
})