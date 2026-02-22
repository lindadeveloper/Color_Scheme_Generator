const getColorScheme = document.getElementById('getColorScheme')
const colorPicking = document.getElementById('colorPicker')
const collapseMenu = document.getElementById('collapse-menu')

getColorScheme.addEventListener('click',() =>{
    const selectedMenu = collapseMenu.value
        fetch(`https://www.thecolorapi.com/scheme?hex=${colorPicking.value.slice(1)}&mode=${selectedMenu}&count=5`)
        .then(response => response.json())
        .then(data => renderColorScheme(data))
})


function renderColorScheme(data){
    const colorPickedChild = document.getElementById('section1').children
    const hexChild = document.getElementById('section2').children
    for (let i = 0; i < colorPickedChild.length; i++){
        colorPickedChild[i].style.backgroundColor = data.colors[i].hex.value
    }
    for (let i = 0; i < hexChild.length; i++){
        hexChild[i].innerText = data.colors[i].hex.value
    }    
}