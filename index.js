const containerEL = document.getElementById('container');
const leftEl = document.getElementById('left');
const rightEl = document.getElementById('right');

const useremailEL = document.getElementById('user-email');
const InvalidemailEL = document.getElementById('invalid-email');
const emailInput = document.getElementById('email');
const submitBtnEl = document.getElementById('submit-btn');

const confirmedMassageEL = document.getElementById('confirmed-message');
const dismissMassageEl = document.getElementById('dismiss-massage');

function formSuccess() {
    confirmedMassageEL.classList.add('active')
    containerEL.classList.add('success')
    leftEl.style.display = 'none'
    rightEl.style.display = 'none'
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

submitBtnEl.addEventListener('click', (e) =>{
    e.preventDefault()
    const email = emailInput.value.trim()

    if(validateEmail(email)) {
        formSuccess()
        useremailEL.innerText = email
        emailInput.value = ''

        InvalidemailEL.classList.remove('active')
        emailInput.classList.remove('active')

    } else{
        InvalidemailEL.classList.add('active')
        emailInput.classList.add('active')
    }
})
dismissMassageEl.addEventListener('click', () =>{
    leftEl.style.display= 'block'
    rightEl.style.display= 'block'
    containerEL.classList.remove('success')
    confirmedMassageEL.classList.remove('active')

})