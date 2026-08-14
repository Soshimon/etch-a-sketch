//create initial grid
const container = document.querySelector("#container");
const mainContainer = document.querySelector("#main-container");

for (let i = 1; i < 17; i++) {
    let div = document.createElement("div");
    for (let j = 1; j < 17; j++) {
        let div2 = document.createElement("div");
        div2.addEventListener("mouseover", () => {
            div2.style.background = "black";
        });
        div.appendChild(div2);
    }
    container.appendChild(div);
}

//resize button
const resizeBtn = document.querySelector("#resize-btn");

resizeBtn.addEventListener("click", () => {
    let newGridSize = prompt ("Input new grid size", "100 is the maximum");
    
    if (newGridSize > 100 || newGridSize < 0) {
        alert("Size not allowed");
    }
    
    else {
        //remove old grid first
        while (container.hasChildNodes()){
            container.removeChild(container.firstChild);
        }

        //create new grid based on input
        for (let i = 1; i <= newGridSize; i++) {
            let div = document.createElement("div");
            for (let j = 1; j <= newGridSize; j++) {
                let div2 = document.createElement("div");
                div2.addEventListener("mouseover", () => {
                    div2.style.background = "black";
                });
                div.appendChild(div2);
            }
            container.appendChild(div);
        }
    }
});

    