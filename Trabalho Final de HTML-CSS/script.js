function validarNome(id) {
    let ver = /^([A-Z]{1}[a-zA-Z]{2,13})$/
    let nome = id.value
    if (ver.test(nome)) {
        resp('inome', 'green')
    } else if (!ver.test(nome)) {
        resp('inome', 'red')
    }
}

function validarSobrenome(id) {
    let ver = /^([A-Z]{1}[a-zA-Z]{2,13})$/
    let sobrenome = id.value
    if (ver.test(sobrenome)) {
        resp('isobrenome', 'green')
    } else if (!ver.test(sobrenome)) {
        resp('isobrenome', 'red')
    }
}

//acabar a validação de data
function validarData(id) {
    let data = id.value
    alert(data)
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