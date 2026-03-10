function greetUser() {
  var name = document.getElementById("name-input").value.trim();
  if (name !== "") {
    document.getElementById("greeting").innerText = "Hello, " + name;
  }
}

function fillBox(boxId, color) {
  var box = document.getElementById(boxId);
  var activeClass = "active-" + color.toLowerCase();

  // Toggle: if already filled, remove color
  if (box.classList.contains(activeClass)) {
    box.classList.remove(activeClass);
  } else {
    box.classList.add(activeClass);
  }

  // Update greeting
  var name = document.getElementById("name-input").value.trim();
  var displayName = name !== "" ? name : "User";
  document.getElementById("greeting").innerText = "Hello, " + displayName;
}