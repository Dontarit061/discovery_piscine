document.getElementById("calculator").addEventListener("submit", (e) => {
    e.preventDefault();

    const left = document.getElementById("left").value;
    const right = document.getElementById("right").value;
    const operator = document.getElementById("operator").value;

    const a = Number(left);
    const b = Number(right);

    if ((operator === "/" || operator === "%") && b === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            result = a / b;
            break;
        case "%":
            result = a % b;
            break;
    }

    alert(result);
    console.log(result);
});

// setInterval(() => {
//     alert("Please, use me...");
// }, 30000);
