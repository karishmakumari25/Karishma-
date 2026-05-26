let screen = "";

function press(value) {

  
  if (value === "c") {
    screen = "";
  }

 
  else if (value === "=") {
    try {
      screen = eval(screen);
    } catch (error) {
      screen = "Error";
    }
  }

  
  else if (isOperator(value)) {

    let lastChar = screen[screen.length - 1];

    
    if (isOperator(lastChar)) {
      return;
    }
    screen += value;
  }

  
  else {
    screen += value;
  }

  document.getElementById("screen").value = screen;
}


function isOperator(char) {
  if (char === "+") return true;
  if (char === "-") return true;
  if (char === "*") return true;
  if (char === "/") return true;

  return false;
}

