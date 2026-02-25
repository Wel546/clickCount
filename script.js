var a = window.document.getElementById('botao')
var cont = window.document.getElementById('contador')
a.addEventListener('mousedown', clicar)
a.addEventListener('mouseup', desclick)
a.addEventListener('mouseenter', entrar)
a.addEventListener('mouseout', sair)
a.addEventListener('mousedown', moreOne)



function clicar() {
    a.innerText = '+1'
    a.style.background = 'rgb(52, 184, 85)'
    a.style.color = 'white'
};

function moreOne() {
    var valor = Number(cont.innerText)
    valor++
    cont.innerText = valor
}

function desclick() {
    a.innerText = 'de novo!'
    a.style.background = 'rgb(121, 36, 170)' 
    a.style.color = 'white'

};

function entrar() {
    a.innerText = 'quase lá!'
    a.style.background = 'rgb(121, 36, 170)'
    a.style.color = 'white'
};

function sair() {
    a.innerText = 'cansou?'
    a.style.background = 'rgb(121, 36, 170)'
    a.style.color = 'white'
};

