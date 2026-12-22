function calculate(operation) {
  var first = parseFloat(document.getElementById("num1").value);
  var second = parseFloat(document.getElementById("num2").value);
  var resultBox = document.getElementById("result");
  var answer;

  if (isNaN(first) || isNaN(second)) {
    resultBox.textContent = "Result: Please enter both numbers.";
    return;
  }

  if (operation === "add") {
    answer = first + second;
  } else if (operation === "subtract") {
    answer = first - second;
  } else if (operation === "multiply") {
    answer = first * second;
  } else if (operation === "divide") {
    if (second === 0) {
      resultBox.textContent = "Result: Cannot divide by zero.";
      return;
    }
    answer = first / second;
  }

  answer = Math.round(answer * 10000) / 10000;
  resultBox.textContent = "Result: " + answer;
}