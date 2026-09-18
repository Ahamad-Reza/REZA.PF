let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        let value = button.innerText;

        // AC
        if (value === "AC") {
            expression = "";
            input.value = "";
        }

        // DELETE
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            input.value = expression;
        }

        // EQUAL
        else if (value === "=") {
            try {
                expression = expression.replace("%", "/100");
                input.value = eval(expression);
                expression = input.value;
            } catch {
                input.value = "Error";
                expression = "";
            }
        }

        // Percentage
        else if (value === "%") {
            expression += "%";
            input.value = expression;
        }

        // Other buttons
        else {
            expression += value;
            input.value = expression;
        }
    });
});