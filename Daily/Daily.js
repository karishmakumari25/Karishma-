document.addEventListener("DOMContentLoaded", function () {

  let button = document.getElementById("showBtn");
  let container = document.getElementById("affirmationContainer");
  let textBox = document.getElementById("affirmationBox");

  button.addEventListener("click", function () {

    container.style.display = "block";

    textBox.innerText = "Loading... ⏳";

    let prompt = "Give me a short, positive affirmation in two line.";

    let url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBTgNv0mreTmHQMuDunDYdYgH7s8p-4x7E";

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    })

    .then(res => res.json())

    .then(data => {
      textBox.innerText =
      data.candidates?.[0]?.content?.parts?.[0]?.text;
    })

    .catch(() => {
      textBox.innerText = "Error!";
    });

  });

});