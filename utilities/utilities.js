function handleToggle (id, status){
document.getElementById(id).style.display = status;
}
function colorActiveDiv (id){
    const color = "#add7f6"
    document.getElementById(id).style.background = color; 
}
function colorActiveDivBorder (id){
    const color = "blue"
    document.getElementById(id).style.borderColor = color; 
}
function colorActiveDivText (id){
    const color = "blue"
    document.getElementById(id).style.color = color; 
}
function colorDeActiveDiv (id){
    const color = ""
    document.getElementById(id).style.background = color; 
}
function colorDeActiveDivBorder (id){
    const color = ""
    document.getElementById(id).style.borderColor = color; 
}
function colorDeActiveDivText (id){
    const color = ""
    document.getElementById(id).style.color = color; 
}