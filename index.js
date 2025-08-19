const items = ["book","pen","clock","apple","class"];
let random , Click , result , mistake = 0;
Click = [];
let keys = document.querySelectorAll(".key div")
keys.forEach(item => {
    item.addEventListener("click", select);
});
random = items[Math.floor(Math.random() * items.length)];
console.log(random);

function select(event){
    event.preventDefault();
    let key = event.target.id
    random = random.toUpperCase();
    if (Click.indexOf(key) == -1) {
        Click.push(key);
        event.target.classList.add("used");
        if (random.indexOf(key) == -1) {
            mistake++;
            uimg();
        }
    }
    check();
    checkIfWin();
    checkIfLose();
}
function uimg(){
    document.querySelector(".img").innerHTML = `<img src="assets/hangman${mistake}.png" alt="hang">`;
}
function checkIfLose(){
    if(mistake == 6){
        document.querySelector("p").innerText = `The word was : ${random.toLowerCase()}`;
        document.querySelector("span").style.display = "block";
        disableAllKeys();
        document.querySelector("p").classList.add("end");
    }
}
function checkIfWin(){
    random = random.toLowerCase();
    if(result === random){
       document.querySelector(".img").innerHTML = `<img src="assets/winner.png" alt="hang">`;
       document.querySelector("span").style.display = "block";
    }
}
function check(){
    result = random.split("");
    let x = result.map(item => Click.indexOf(item) == -1 ? "_" : item);
    result = x.join('');
    result = result.toLowerCase();
    document.querySelector("p").innerText = `${result}`;
}
function disableAllKeys(){
    keys.forEach(item => {
        item.removeEventListener("click", select);
    });
}
check();
