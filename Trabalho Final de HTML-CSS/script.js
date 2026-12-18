function validarNome(id) {
    let nome = id.value
    if (nome.lenght < 3 || nome.lenght > 14) {
        resp('inome', 'red')
    } else {
        resp('inome', 'green')
    }
}

function validarSobrenome(id) {
    let sobrenome = id.value
    if (sobrenome.lenght < 3 || sobrenome.lenght > 14) {
        resp('isobrenome', 'red')
    } else {
        resp('isobrenome', 'green')
    }
}

function validarEmail(id) {
    let email = /^(.+\@.+\..+)$/
    if (!email.test(id.value)) {
        resp('iemail', 'red')
    } else if (email.test(id.value)) {
        resp('iemail', 'green')
    }
}

function validarTel(id) {
    let tel = /(^([0-9]{9,9})|^)$/
    if (!tel.test(id.value)) {
        resp('itel', 'red')
    } else if (tel.test(id.value)) {
        resp('itel', 'green')
    }
}

function resp(campo, cor) {
    if (cor == 'red') {
        document.getElementById(campo).style.border = '2px solid red'
    } else if (cor == 'green') {
        document.getElementById(campo).style.border = '2px solid green'
    }
}