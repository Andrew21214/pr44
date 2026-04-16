
let myHeading = document.querySelector('h1');
myHeading.textContent = 'Hello world!';



let myImage = document.getElementById('myImage');

myImage.onclick = function () {
    let mySrc = myImage.getAttribute('src');

    if (mySrc.includes('1.png')) {
        myImage.setAttribute('src', 'images/firefox2.png');
    } else {
        myImage.setAttribute('src', 'images/1.png');
    }
};



let myButton = document.getElementById('changeUser');

function setUserName() {
    let myName = prompt('Введи своє ім’я:');
    
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem('name', myName);
        myHeading.textContent = 'Привяу!, ' + myName + '!';
    }
}



if (!localStorage.getItem('name')) {
    setUserName();
} else {
    let storedName = localStorage.getItem('name');
    myHeading.textContent = 'Привяу!, ' + storedName + '!';
}



myButton.onclick = function () {
    setUserName();
};