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

function validarData(id) {
    let data = new Date()
    let dataVal = new Date(id.value)
    let dia = dataVal.getDate() 
    let mes = dataVal.getMonth() + 1
    let ano = dataVal.getFullYear()
    if (!isNaN(dataVal) && dataVal < data) {
        if (ano < 1900) {
            resp('idatan', 'red')
        } else {
            resp('idatan', 'green')
        }        
        if (mes == 2 || mes == 4 || mes == 6 || mes == 9 || mes == 11) {
            if (mes == 2 && dia > 28 || dia > 30) {
                resp('idatan', 'red')
            } else {
                resp('idatan', 'green')
            }
        } 
    } else {
        resp('idatan', 'red')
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
    let sub = 'ienviar'
    if (cor == 'red') {
        document.getElementById(campo).style.border = '2px solid red'
        document.getElementById(sub).style.background = 'gray'
        document.getElementById(sub).disabled = true
    } else if (cor == 'green') {
        document.getElementById(campo).style.border = '2px solid green'
        document.getElementById(sub).style.background = '#B20000'
        document.getElementById(sub).disabled = false
    }
}