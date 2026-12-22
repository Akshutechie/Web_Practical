var greetBtn = document.getElementById("greetBtn");
var greetMessage = document.getElementById("greetMessage");

greetBtn.addEventListener("click", function () {
  var hour = new Date().getHours();
  var partOfDay;

  if (hour < 12) {
    partOfDay = "Good morning";
  } else if (hour < 17) {
    partOfDay = "Good afternoon";
  } else {
    partOfDay = "Good evening";
  }

  greetMessage.textContent = partOfDay + "! Thank you for visiting my portfolio.";
});