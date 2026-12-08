/*
Information Retrieval Methods :
It will retreive information about the particular element

1.textContent() : It will return the text which is present in the HTML representation
2.innerText() : It will display human redable text of an element (Only visible text)
3.innerHTML() : It will return the text between starting and ending tag
4.inputValue() : To fetch the input value
5.getAttribute() : Fetch the attribute value
6.allTextContents() :Fetches all the values of the tag given
7.allInnerTexts() :Fetches all visible texts
8.count() : Print the count

State Methods :
1.isVisible()
2.isHidden()
3.isEnabled()
4.isDisabled()
5.isChecked() => Only used for checkboxes
6.isEditable()

Waiting Methods :


Filtering on multiple elements :
1.first()
2.last()
3.nth()
4.filter()


*/
import{test,expect} from '@playwright/test'
test('TextContent vs InnerText Vs innerHTML',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let textcontent=await page.locator('#singleFileForm').textContent()
    let innertext =await page.locator('#singleFileForm').innerText()
    let innerHtml=await page.locator('#singleFileForm').innerHTML()
    console.log('TextContent :',textcontent)
    console.log('InnerText :',innertext)
    console.log('InnerHTML :',innerHtml)
})

test('InputValue',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let nameinput=page.getByPlaceholder('Enter Name')
    await nameinput.fill('QA Masters')
    let name2=page.locator('[id="textarea"]')
    await name2.fill('Hello QA Test')
    let output=await nameinput.inputValue()
    let output2=await name2.inputValue()

    console.log('Output is :',output)
    console.log('Output 2 is :',output2)
    
})

test('getAttribute method',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let a=page.getByPlaceholder('Enter Name')
    let output=await a.getAttribute('maxlength')
    console.log('Attribute value is :',output)  
})

test('allTextContent and allInnerTexts',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    let a=page.locator('option')
    console.log('Count is :',await a.count())
    let output=await a.allTextContents()
    console.log('Value is :',output) 
    let output2=await a.allInnerTexts()
    console.log('Texts is :',output2) 
})