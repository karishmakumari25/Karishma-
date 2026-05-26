let input = document.getElementById("topicInput");
let button = document.getElementById("generateBtn");
let output = document.getElementById("outputBox");

button.addEventListener("click", function () {

    let topic = input.value;

    if (topic === "") {
        output.innerHTML = "Please enter a topic";
        return;
    }

    let prompt = `Give a simple question and answer on ${topic}`;

    output.innerHTML = "⏳ Loading...";

    fetch("https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=AIzaSyBTgNv0mreTmHQMuDunDYdYgH7s8p-4x7E", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ]
        })
    })

    .then(res => res.json())

    .then(data => {

        let text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        output.innerHTML = text;

    })

    .catch(() => {
        output.innerHTML = "Something went wrong";
    });

});