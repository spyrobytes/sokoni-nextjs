/* firebase SDK initialization
 * firestore, app-check, and
 * form data push to cloud firestore
 * Without these routines, you'll have no access to the Firebase SDK,
 * and no access to Firebase hosting
 * ===========================================================================*/
import {
    initializeApp,
    getApps
} from "https://www.gstatic.com/firebasejs/9.7.0/firebase-app.js";
import {
    serverTimestamp,
    getFirestore,
    collection,
    addDoc,
} from 'https://www.gstatic.com/firebasejs/9.7.0/firebase-firestore.js';

// app-check
import {
    initializeAppCheck,
    ReCaptchaV3Provider
} from 'https://www.gstatic.com/firebasejs/9.7.0/firebase-app-check.js';

// config object
const firebaseConfig = {
    apiKey: "AIzaSyBxH3D4Oic-Ox1ciAemzqInA279VRLqWRk",
    authDomain: "sokoni-bep.firebaseapp.com",
    projectId: "sokoni-bep",
    storageBucket: "sokoni-bep.appspot.com",
    messagingSenderId: "50695271809",
    appId: "1:50695271809:web:a1549e510c097e7656e480"
};
// Initializations: firebase, firestore, app-check
const app = !getApps().length ? initializeApp( firebaseConfig ) : getApps();
const db = getFirestore(app);

// app-check with ReCaptchaV3 Provider. The reCaptcha is transparent
// to your visitor
const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider('6LeFHO4fAAAAALoGgQb6vKxlelwQFMnXS2YM51tc'),
    isTokenAutoRefreshEnabled: true
});

const VALID_NAME_REGEX_1 = /^[a-zA-Z]+$/; // match only alphabetic characters
const EMAIL_REGEX = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
const MIN_NAME_LEN = 3;
const MAX_NAME_LEN = 25;

let form = document.getElementById('reg-form');

form.addEventListener('submit', validate, false);

async function validate(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstname").value,
        lastName = document.getElementById("lastname").value,
        email = document.getElementById("email").value,
        error_message = document.getElementById("error_message");

    error_message.style.padding = "10px";

    let text;
    if (isEmpty(firstName) || firstName.length < MIN_NAME_LEN
        || firstName.length > MAX_NAME_LEN || !isValidName(firstName)) {
        text = "Please Enter valid first Name";
        error_message.innerHTML = text;
        return false;
    }
    if (isEmpty(lastName) || lastName.length < MIN_NAME_LEN
        || lastName.length > MAX_NAME_LEN || !isValidName(firstName)) {
        text = "Please Enter valid last Name";
        error_message.innerHTML = text;
        return false;
    }
    if (!isValidEmail(email)) {
        text = "Please Enter valid Email";
        error_message.innerHTML = text;
        return false;
    }
    // coast is clear now
    try {
        const docRef = await addDoc(collection(db, 'contact-form'), {
            fname: firstName,
            lname: lastName,
            email: email,
            timestamp: serverTimestamp(),
        });
        //console.log("Document written with ID: ", docRef.id); //#debug
        form.reset();
        error_message.style.padding = "10px"; // set if not already set
        text = "Thanks for subscribing to our newsletter."
        error_message.innerHTML = text;
        error_message.style.backgroundColor = 'green';
        clearMsg(error_message, 3000);
    } catch (e) {
        //console.error("Error adding document: ", e); //#debug
        text = "Server error in sending your form."
        error_message.innerHTML = text;
    }
    return true;
}

const isValidEmail = function (emailAddress) {
    return !!(emailAddress.trim()).match(EMAIL_REGEX);
}
const isEmpty = (value) => {
    let newVal = value;
    if (typeof value === "string") {
        newVal = value.trim();
    }
    return !newVal;
};

/**
 * Only alphabetic chars are valid in names
 */
const isValidName = function(name) {
    return !!name.match(VALID_NAME_REGEX_1);
}

/**
 * remove element from view
 * @param element target element
 * @param delay time in milliseconds
 */
let clearMessage = function(element, delay) {
    setTimeout(() => {
        element.classList.add('clear');
        element.addEventListener('animationend', () => {
                element.style.display = "none";
                //location.reload(); // non-performant
            }
        )
    }, delay)
}

/**
 * Clear out messages and reset inline styles
 * @param element target element
 * @param delay time in milliseconds
 */
let clearMsg = function (element, delay) {
    setTimeout( () => {
        element.classList.add('clear');
        element.addEventListener('animationend', () => {
                // reset all inline style
                element.innerHTML = "";
                element.style.padding = "0";
                element.style.background = "#fe8b8e";
                element.classList.remove('clear');
            }
        )
    }, delay)
}