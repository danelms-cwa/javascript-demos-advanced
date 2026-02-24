function filterItems() 
{
    //forces the value to be lower case for easy comparisons!
    let input = document.getElementById("search-box").value.toLowerCase();
    //gets a list of all the items
    let items = document.getElementsByClassName("item");

    //loops through each item (i is the index position of each item)
    for (let i = 0; i < items.length; i++) 
    {
        let text = items[i].textContent.toLowerCase();

        if (text.includes(input)) 
        {
            //this assigns the CSS "display: block;" to the element
            items[i].style.display = "block";
        } 
        else 
        {
            items[i].style.display = "none";
        }
    }
}

