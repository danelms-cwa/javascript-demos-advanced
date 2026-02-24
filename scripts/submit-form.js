function clearForm() 
{
    //retrieve data stored in "nameInput", assign it to a variable
    let name = document.getElementById("nameInput").value;
    //find form by its ID, and reset it (empty the entered text)
    document.getElementById("myForm").reset();
    //log a message (you can see this in the inspector - very helpful for debugging!)
    console.log("form reset");
    //use name from form in an alert (pop up)
    alert("Information submitted. Thanks, " + name + ".")
}


