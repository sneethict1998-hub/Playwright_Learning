/*
Xpath :
It is an XML path to identify element in a Webpage
Two Types :
1.Absolute Xpath
It will start from root.
eg : /html/body/div[4]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div[4]/div[1]/div/div/div[1]/div[1]/div/div/div/div/div[2]/div[1]/input[1]
Starts with single slash /
It is slightly faster than relative xpath
If application is very small, and it will not change in future, then use Absolute Xpath



2.Relative Xpath
It will start from the exact node what you require node
Starts with double slash //
Different Syntaxes :
1.//tag[@attribute='attributevalue']
Eg : //input[@id="name"]

2.//tag[@attribute='attributevalue'][@attribute='attributevalue'] - Multiple Attributes
Eg : //input[@id="email"][@name="email"]

3.//tag[@atribute1='Value1' or @attribute2='Value2']
Eg : //input[@id="email"or @name="hello"]

4.//tag[@atribute1='Value1' and @attribute2='Value2']
Eg : //input[@id="email"and @name="email"]

5.//tagname[text()='<webelementtext>']
Eg : //label[text()='Email Address:']

6.contains => Applicable for Attribute or Text level
//tagname[contains(@attribute,'value')]
//tagname[contains(text(),'value')]
Eg : //h1[contains(text(),'Automation Testing')]

7. starts-with()
//tagname[starts-with(@attribute,'value')]
Eg : //input[starts-with(@id,'na')]

8. Indexing methods
(//tagname)[<index>]
Eg : (//a[@class="nav-a  " and @data-csa-c-type="link"])[1] //amazon.in

8a. last method
(//tag[@attribute='attributevalue'])[last()]
(//a[@class="nav-a  " and @data-csa-c-type="link"])[last()] //amazon.in

8b. position()
(//a[@class="nav-a  " and @data-csa-c-type="link"])[5] or
(//a[@class="nav-a  " and @data-csa-c-type="link"])[position()=5] //amazon.in

8c.Ignore first two positions and display others
(//a[@class="nav-a  " and @data-csa-c-type="link"])[position()>2]

8d.Even position elements
(//a[@class="nav-a  " and @data-csa-c-type="link"])[position()mod 2=0]

9.normalize-space()
//a[normalize-space(@id)='1243']

Operators :
!=
>
<
<= 
These are only for numeric values

/ => immediate child
// => descedants
/. => current node
/.. => immediate parent

Eg : //div[@class="fauxborder-left tabs-fauxborder-left"]/..

Xpath axes :
axes => relationship
Child 
parent

ancestor
descedant

following
preceding

following-sibling
preceding-sibling

currentnode/axesmethod::destinationnode

*/