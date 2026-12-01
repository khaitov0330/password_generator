const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let actionBtnEl = document.getElementById('action-btn-el')
let resultBtn1El = document.getElementById('result-btn1-el')
let resultBtn2El = document.getElementById('result-btn2-el') 

function getRandomCharacter() {
    let randomIndex = Math.floor(Math.random() * characters.length)
    return characters[randomIndex]
}

function generatePassword(){
    let password = ''
    for (let i = 0; i<15; i++){
        password += getRandomCharacter()
    }
    return password
    
}
function renderPassword(){
    resultBtn1El.textContent = generatePassword()
    resultBtn2El.textContent = generatePassword()
}
actionBtnEl.addEventListener('click', renderPassword)


