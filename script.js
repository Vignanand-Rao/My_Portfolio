console.log("Portfolio Loaded");

const projectBoxes = document.querySelectorAll(".project-box");

projectBoxes.forEach(box => {

    const button = box.querySelector(".toggle-btn");

    button.addEventListener("click", () => {

        box.classList.toggle("active");

        if(box.classList.contains("active")){

            button.innerHTML = "-";

        }
        else{

            button.innerHTML = "+";

        }

    });

});