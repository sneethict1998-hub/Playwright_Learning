/*
Xpath Axes(relation) methods :
If you don't have any unique identifiers to identify an element
Dom is dynamic
Need to locate elements based on other elements

Syntax :
//currentnode/axesmethod::filtering(destinationnode)
 or
//currentnode/axesmethod::tagname[index]
 or
//currentnode/axesmethod::directxpath

Methods :
1.Child => used to get all children of a current node

Eg : //section[@id="role-locators"]/child::* //if * is there, then it will return all childrens
To move to particular element from parent node
Eg : //section[@id="role-locators"]/child::div

2.Parent =>It will select parent of the current node
Eg : //section[@id="role-locators"]/child::div/parent::section
Eg : //label[text()='Email Address:']/parent::div
or
//label[text()='Email Address:']/parent::*

3.Ancestor =>It will return parent +next levels of heirarchy
Eg : //label[text()='Email Address:']/ancestor::*
By using filtering condition :
Eg : //label[text()='Email Address:']/ancestor::div[@class="post-outer"]

4.descendant => it will return all the children
It will return all the elements in the section
Eg :
//section[@id="label-locators"]/descendant::input[@aria-labelledby="age-label"]

5.preceding =>If you don't have any relationship
To move to above element
Eg : //section[@id="label-locators"]/descendant::input[@aria-labelledby="age-label"]/preceding::h3[@itemprop="name"]


6.following => To move below from your element
Eg :
//button[text()='Primary Action']/following::a[@href="#" and @title="Home page link"]

7.preceding-sibling => Selects all the siblings before your current node
Eg :
//td[text()='JAVA']/preceding-sibling::td

By using filtering with index :
//td[text()='JAVA']/preceding-sibling::td[2]

8.following-sibling => get all siblings after your current node
Eg :
//table[@id="taskTable"]/tbody//td[text()='Chrome']/following-sibling::td[3]

1. Following or preceding with index technique
2. Ancestor - descendant technique







*/