//getting the html tags
let btn = document.querySelector(".btn");
let inputTxt = document.querySelector("#input");
let unOrder = document.querySelector("ul")

btn.addEventListener("click",addTask)

//declaring function



function addTask() {
    let listItems = document.createElement("li");
    let deleteBtn = document.createElement("button");


   
    let inputValueTxt = inputTxt.value;
 
    listItems.textContent = inputValueTxt;
    //CLEAR INPUT
    inputValueTxt = " "

    


    deleteBtn.innerText = "DELETE";
    

    //appending class
    listItems.classList.add("list")
    //
    listItems.addEventListener("click",()=>{
        // inputValueTxt.style.textDecoration = "line - through";
        listItems.classList.add("line")
    })


    //appending the element
    listItems.appendChild(deleteBtn)
    unOrder.append(listItems);
 
    //delete  event
    deleteBtn.addEventListener("click",deleteList);
 
    //delete function
    function deleteList() {
        listItems.remove()
    }
    

}














