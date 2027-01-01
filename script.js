let input = document.querySelector("#inp")
let listContainer = document.querySelector(".list-container");
let addbtn = document.querySelector("#addbtn");
let taskarr = [];


function renderUi(){
    listContainer.innerHTML = "";
    taskarr.forEach((val,index) => {
        listContainer.innerHTML += `<div class="list-item">
                <p style="text-decoration: ${val.isCompleted? "line-through" :"none"};">${val.task}</p>
                <div class="btns">
                    <button onclick="completeTask(${index})">Complete</button>
                    <button id="del" onclick="deleteTask(${index})">Delete</button>
                </div>
            </div>`
    })
}

addbtn.addEventListener("click", () => {
    if (input.value.trim() === "") {
        alert("Please enter a valid task")
        return "";
    }

    taskarr.push({task:input.value,isCompleted:false});
    renderUi();
    input.value = "";
})

function deleteTask(index){
    taskarr.splice(index,1);
    renderUi();
}

function completeTask(index){
    taskarr[index].isCompleted=!taskarr[index].isCompleted;
    renderUi();
    console.log(taskarr)
}