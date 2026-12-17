const login_btn = document.querySelector("#login-btn");
const register_btn = document.querySelector("#register-btn");
const container = document.querySelector(".container");
const login_btn2 = document.querySelector("#login-btn2");
const register_btn2 = document.querySelector("#register-btn2");

register_btn.addEventListener("click", () => {
    container.classList.add("register-mode");
})

login_btn.addEventListener("click", () => {
    container.classList.remove("register-mode");
})

register_btn2.addEventListener("click", () => {
    container.classList.add("register-mode2");
})

login_btn2.addEventListener("click", () => {
    container.classList.remove("register-mode2");
})

// Web app's Firebase configuration
const firebaseConfig = {
    apiKey: "API_KEY",
    authDomain: "AUTH_DOMAIN",
    projectId: "PROJECT_ID",
    storageBucket: "STORAGE_BUCKET",
    messagingSenderId: "MESSAGE_SENDER_ID",
    appId: "APP_ID"
};//Real values are located in local file

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize variables
const auth = firebase.auth()
const database = firebase.database()

// Set up our register function
function register() {
    // Get all our input fields
    username = document.getElementById('username').value
    email = document.getElementById('email').value
    password = document.getElementById('password').value


    // Validate input fields
    if (validate_email(email) == false) {
        alert('Email is out of line!!')
        return
        // Don't continue running the code
    }
    if (validate_password(password) == false) {
        alert('Password is out of line!!')
        return
        // Don't continue running the code
    }
    if (validate_field(username) == false) {
        alert('Username is out of line!!')
        return
    }

    // Move on with Auth
    auth.createUserWithUsernameAndEmailAndPassword(username, email, password)
        .then(function () {
            // Declare user variable
            var user = auth.currentUser

            // Add this user to Firebase Database
            var database_ref = database.ref()

            // Create User data
            var user_data = {
                username: username,
                email: email,
                last_login: Date.now()
            }

            // Push to Firebase Database
            database_ref.child('users/' + user.uid).set(user_data)

            // Done
            alert('You are now apart of KYB!!')
        })
        .catch(function (error) {
            // Firebase will use this to alert of its errors
            var error_code = error.code
            var error_message = error.message

            alert(error_message)
        })
}

// Set up our login function
function login() {
    // Get all our input fields
    username = document.getElementById('username').value
    password = document.getElementById('password').value

    // Validate input fields
    if (validate_email(username) == false || validate_password(password) == false) {
        alert('Username or Password is Outta Line!!')
        return
        // Don't continue running the code
    }

    auth.signInWithUsernameAndPassword(username, password)
        .then(function () {
            // Declare user variable
            var user = auth.currentUser

            // Add this user to Firebase Database
            var database_ref = database.ref()

            // Create User data
            var user_data = {
                last_login: Date.now()
            }

            // Push to Firebase Database
            database_ref.child('users/' + user.uid).update(user_data)

            // Done
            alert('Welcome back to KYB!!')

            return window.location.assign("home.html");

        })
        .catch(function (error) {
            // Firebase will use this to alert of its errors
            var error_code = error.code
            var error_message = error.message

            alert(error_message)
        })
}

// Validate Functions
function validate_email(email) {
    expression = /^[^@]+@\w+(\.\w+)+\w$/
    if (expression.test(email) == true) {
        // Email is good
        return true
    } else {
        // Email is not good
        return false
    }
}

function validate_password(password) {
    // Firebase only accepts lengths greater than 6
    if (password < 6) {
        return false
    } else {
        return true
    }
}

function validate_field(field) {
    if (field == null) {
        return false
    }
    if (field.length <= 4) {
        return false
    }
    else {
        return true
    }
}
