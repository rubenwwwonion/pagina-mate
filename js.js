let Input=document.getElementById("Input")
let Input2=document.getElementById("Input2")
let Boton=document.getElementById("division")
let Boton2=document.getElementById("multiplicacion")
let Boton3=document.getElementById("suma")
let Boton4=document.getElementById("resta")
let R=document.getElementById("Result")
let no1
let no2
let r

division.addEventListener("click", zz)
multiplicacion.addEventListener("click", zzz)
suma.addEventListener("click", zzzz)
resta.addEventListener("click", zzzzz)

function zz (){
    no1=Number(Input.value)
    no2=Number(Input2.value)

    r= no1 + no2

    R.textContent=r
}
function zzz (){
    no1=Number(Input.value)
    no2=Number(Input2.value)

    r= no1 - no2

    R.textContent=r
}
function zzzz (){
    no1=Number(Input.value)
    no2=Number(Input2.value)

    r= no1 * no2

    R.textContent=r
}
function zzzzz (){
    no1=Number(Input.value)
    no2=Number(Input2.value)

    r= no1 / no2

    R.textContent=r
}