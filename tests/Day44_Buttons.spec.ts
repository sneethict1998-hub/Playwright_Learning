/*
Button tagname : button
Identification technique :
Go in this order
1.Go with getByRole
2.getByText
3.CSS => For ID use #, for class use .
4.Test ID
5.Xpath

Operations :
click() 
dblclick()
click({button:'right'})
click({force:true}) //if any button is overlapped, use force option



*/
import{test,expect} from '@playwright/test'
test('Buttons',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByRole('button',{name:'Submit'}).first().click()
    console.log(await page.getByRole('button',{name:'Submit'}).first().getAttribute('class'))
})

test('Handling multiple buttons',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let allbuttons=await page.locator('button')
    let countofbuttons=await allbuttons.count()
    for(let i=0;i<countofbuttons;i++)
    {
        console.log(await allbuttons.nth(i).textContent())
    }
})