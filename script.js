const form = document.getElementById('signup-form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const telephone = document.getElementById('telephone');
const place = document.getElementById('place');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

// Show input error message
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

// Show success outline
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

// Check username
function checkUsername(input) {
    if (input.value.trim() === '') {
        return;
    }
    const length = input.value.trim().length;
    if (length < 3 || length > 15) {
        showError(input, 'Username must be between 3 and 15 characters');
    } else {
        showSuccess(input);
    }
}

// Check email is valid
function checkEmail(input) {
    if (input.value.trim() === '') {
        return;
    }
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
    } else {
        showError(input, 'Email is not valid');
    }
}

// Check telephone is valid
function checkTelephone(input) {
    if (input.value.trim() === '') {
        return;
    }
    const re = /^\d{10}$/; // Simple 10-digit phone number
    if (re.test(input.value.trim())) {
        showSuccess(input);
    } else {
        showError(input, 'Telephone must be 10 digits');
    }
}

// Check place has minimum length
function checkPlace(input) {
    if (input.value.trim() === '') {
        return;
    }
    if (input.value.trim().length >= 2) {
        showSuccess(input);
    } else {
        showError(input, 'Place must be at least 2 characters');
    }
}

// Check password length
function checkPassword(input) {
    if (input.value.trim() === '') {
        return;
    }
    if (input.value.length < 6) {
        showError(input, 'Password must be at least 6 characters');
    } else {
        showSuccess(input);
    }
}

// Check required fields
function checkRequired(inputArr) {
    inputArr.forEach(function(input) {
        if (input.value.trim() === '') {
            showError(input, `${getFieldName(input)} is required`);
        }
    });
}

// Check passwords match
function checkPasswordsMatch(input1, input2) {
    if (input1.value.trim() === '' || input2.value.trim() === '') {
        return;
    }
    if (input1.value !== input2.value) {
        showError(input2, 'Passwords do not match');
    } else {
        showSuccess(input2);
    }
}

// Get fieldname
function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

// Event listeners
form.addEventListener('submit', function(e) {
    e.preventDefault();

    checkRequired([username, email, telephone, place, password, password2]);
    checkUsername(username);
    checkEmail(email);
    checkTelephone(telephone);
    checkPlace(place);
    checkPassword(password);
    checkPasswordsMatch(password, password2);
});
