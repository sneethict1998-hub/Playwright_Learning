/*
Link will contain herf
<a => Links

Identification Technique :
1.getByRole
2.css with #id
3.getByText
4.Xpath
5.TestID => getByTestID

Operations :
click()
dblclick()
click({button:'right'})
click({force:true})


*/
import{test,expect} from '@playwright/test'
test('Links',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#crosscol').getByRole('link',{name:'Home'}).click()
    console.log(await page.locator('#crosscol').getByRole('link',{name:'Home'}).getAttribute('href'))

    console.log(await page.locator('#crosscol').getByRole('link').allInnerTexts())
})