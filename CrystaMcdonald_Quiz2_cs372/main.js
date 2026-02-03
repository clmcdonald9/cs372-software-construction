
let slideshowIndex = 0;

function changeSlide() {

    const slide = document.getElementById("img_slide");
    if(slide) {
        const slides = [
        "images/slide1.png",
        "images/slide2.png",
        "images/slide3.png",
        "images/slide4.png"
        ]

        slide.src = slides[slideshowIndex];

        slideshowIndex += 1;

        if (slideshowIndex >= 4) {
            slideshowIndex = 0;
            console.log(slideshowIndex);
        }

        setTimeout(changeSlide, 4000);
    }
}

const form = document.getElementById("form_loginForm");
if(form) { 
    form.addEventListener("submit", function (submission) {
        if (!checkName()) {
            submission.preventDefault();
        }

    });
}

function checkName() {

    const username = document.getElementById("text_username").value;
    const usernameRegex = /^[a-z]+$/i;

    let validUsername = username.match(usernameRegex);

    if (validUsername) {
        return true;
    }
    else {
        alert("Username must only contain letters a-z");
        return false;
    }
}

changeSlide();