const API_KEY = "AIzaSyBFdBI3dlm0NdLTwKMfX1IV_Ts9xbioB6g";

let input = document.getElementById("userInput");
let output = document.getElementById("output");

document.getElementById("askBtn").addEventListener("click", () => callAI("ask"));
document.getElementById("sumBtn").addEventListener("click", () => callAI("summary"));
document.getElementById("ideaBtn").addEventListener("click", () => callAI("ideas"));
document.getElementById("defBtn").addEventListener("click", () => callaI("definition"));

async function callAI(type){

    let text = input.value;

    if(text === ""){
        output.innerText = "Please enter something";
        return;
    }

    let prompt = "";

    
    if(type === "ask"){
        prompt = "Give a short 2-3 line answer: " + text;
    }

    else if(type === "summary"){
        prompt = "Explain in 6-7 lines like a story: " + text;
    }

    else if(type === "ideas"){
        prompt = "Give 2 short and simple creative ideas in only 5-7 lines about: " + text;
    }

    else if(type === "definition"){
        prompt = "Define this word in simple 2 lines: " + text;
    }

    output.innerText = "Generating...";

    let response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                contents: [{parts: [{text: prompt}]}]
            })
        }
    );

    let data = await response.json();

    if(data.candidates){
        output.innerText = data.candidates[0].content.parts[0].text;
    } else {
        output.innerText = "Error: " + data.error.message;
    }
}