const form = document.getElementById('form')
const firstname_input = document.getElementById('firstname-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('password-input')
const repeat_password_input = document.getElementById('repeat-password-input')
const error_message = document.getElementById('error-message')



form.addEventListener('submit', (e) => {
    e.preventDefault()

    let errors = []

    if (firstname_input) {
        errors = getSignupFormErrors(
            firstname_input.value,
            email_input.value,
            password_input.value,
            repeat_password_input.value
        )
    } else {
        errors = getLoginFormErrors(
            email_input.value,
            password_input.value
        )
    }

    if (errors.length > 0) {
        error_message.innerText = errors.join('. ')
    } else {
        error_message.innerText = ''
        window.location.href = 'menu.html'
    }
})

function getSignupFormErrors(firstname, email, password, repeatPassword) {
    let errors = []

    if (firstname === '' || firstname == null) {
        errors.push('Se requiere Primer Nombre')
        firstname_input.parentElement.classList.add('incorrect')
    }

    if (email === '' || email == null) {
        errors.push('Se requiere email')
        email_input.parentElement.classList.add('incorrect')
    }

    if (password === '' || password == null) {
        errors.push('Se requiere contraseña')
        password_input.parentElement.classList.add('incorrect')
    }

    if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]{12,}$/) {
        errors.push('La contraseña debe tener al menos una Mayúscula y minúscula, un número y un símbolo')
        password_input.parentElement.classList.add('incorrect')
    }

    if (password !== repeatPassword) {
        errors.push('Las contraseñas no coinciden')
        password_input.parentElement.classList.add('incorrect')
        repeat_password_input.parentElement.classList.add('incorrect')
    }

    return errors
}

function getLoginFormErrors(email, password) {
    let errors = []

    if (email === '' || email == null) {
        errors.push('Se requiere email')
        email_input.parentElement.classList.add('incorrect')
    }

    if (password === '' || password == null) {
        errors.push('Se requiere contraseña')
        password_input.parentElement.classList.add('incorrect')
    }
    if (email !== '' && password !== '') {
        if (
            email.trim() !== usuarioPrueba.email ||
            password.trim() !== usuarioPrueba.password
        ) {
            errors.push('Email o contraseña incorrectas')
            email_input.parentElement.classList.add('incorrect')
            password_input.parentElement.classList.add('incorrect')
        }
    }

    return errors
}

//Validación credenciales
const usuarioPrueba = {
    email: 'usuario@wallet.cl',  //Usuario de prueba
    password: 'HenryCavillMiSalvador!12'
}


const allInputs = [
    firstname_input,
    email_input,
    password_input,
    repeat_password_input
].filter(input => input != null)

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('incorrect')) {
            input.parentElement.classList.remove('incorrect')
            error_message.innerText = ''
        }
    })
})

