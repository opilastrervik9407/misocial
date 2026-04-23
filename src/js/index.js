let burgerMenu = document.getElementById("burger_menu")
let buttonInput = document.getElementById("burger_menu_input");
let popup = document.getElementById("menu");
// let exit = document.getElementById("exit");

buttonInput.onchange = function () {
    if (buttonInput.checked) {
        popup.style.right = "0"
        burgerMenu.style.position = "fixed"
        burgerMenu.style.transform = "scale(0.9)" // або зсув
    } else {
        popup.style.right = "-100%"
        burgerMenu.style.position = "static"
        burgerMenu.style.transform = "scale(1)"
    }
};

// exit.onclick = function () {
//     popup.classList.remove("active");
// };