
const passwordEl = document.querySelector('.password_result');
const generationBtn = document.querySelector('.generation_btn');
const copyBtn = document.querySelector('.copy_btn');
const successDialog = document.querySelector('.success');

passwordEl.addEventListener('click', (e) => {
    if (passwordEl.value !== '') {
        navigator.clipboard.writeText(passwordEl.value);
        showSuccessDialog();
    }
})

copyBtn.addEventListener('click', (e) => {
    if (passwordEl.value !== '') {
        navigator.clipboard.writeText(passwordEl.value);
        showSuccessDialog();
    }
})

generationBtn.addEventListener('click', (e) => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
    let result = '';
    let length = Math.floor(Math.random() * (30 - 10 + 1)) + 10;

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }

    passwordEl.value = result;
})

function showSuccessDialog() {
    successDialog.style.display = 'block';
    setTimeout(function() {
        successDialog.style.display = 'none';
    }, 500)
}