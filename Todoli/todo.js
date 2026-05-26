function add(){
    let input = document.getElementById("input");
    let task = input.value;

    if(task === ""){
        alert("Please enter task");
        return;
    }

    let div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.margin = "10px 0";

    let p = document.createElement("p");
    p.innerText = task;

    let btnBox = document.createElement("div");

    
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = function(){
        div.remove();
    };

    
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function(){
        let newTask = prompt("Edit task:", p.innerText);
        if(newTask){
            p.innerText = newTask;
        }
    };

    btnBox.append(editBtn,delBtn);
    div.append(p,btnBox);
   

    document.getElementById("list").appendChild(div);

    input.value = "";
}
console.log(document);