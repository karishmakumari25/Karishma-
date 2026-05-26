const button = document.getElementById("getjoke");
const jokebox = document.getElementById("jokebox");


const API_URL = "https://official-joke-api.appspot.com/random_joke";

button.addEventListener("click",()=>{
    console.log("button clicked!");

    jokebox.innerText = "Loading...";

fetch(API_URL)
  .then(response => response.json())
  .then(data =>{
    jokebox.innerText = data.setup +"😂\n"+data.punchline;
  })
  .catch(error=>{
      jokebox.innerText = "Something went wrong😢";
      console.log(error);
  });

  });