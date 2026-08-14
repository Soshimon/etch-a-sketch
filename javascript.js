const container = document.querySelector("#container");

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

    