let count = document.getElementById("count");
let c = 0;

function increasebtn() {
    c++;
    count.textContent = c;
}

function decreasebtn() {
    if (c > 0) {
        c--;
    }
    count.textContent = c;
}

function resetbtn() {
    c = 0;
    count.textContent = c;
}

