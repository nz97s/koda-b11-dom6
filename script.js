const input = document.querySelector('input')
const img = document.querySelector('img')
const button = document.querySelector('button')

button.addEventListener('click', function(){
    if (input.type === "password") {
    input.type = "text"
    img.src = "eye-off.svg"
    } else {
        input.type = "password"
        img.src = "eye.svg"
    }
})
