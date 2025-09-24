document.addEventListener("DOMContentLoaded", () => {
    for(let i = 1; i <=5; i++){
        console.log(`ループ回数: ${i}`);        
    }
    
    const button = document.getElementById("showButton");
    const input = document.getElementById("textInput");
    const displayTable = document.querySelector("#displayTable tbody");
    const colorButton = document.getElementById("changeColorButton");

    const colors = ["lightblue", "lightgreen", "lightcoral"];
    let colorIndex = 0;

    const highlightClasses = ["highlight-blue", "highlight-green", "highlight-red"];
    let highlightIndex = 0;

    button.addEventListener("click", () => {
        const value = input.value.trim();
        if (value === "") {
            alert("入力値が空です。");
            return;
        }

        if (displayTable.rows.length >= 3) {
            displayTable.deleteRow(0);
        }

        const row = document.createElement("tr");
        row.classList.add(highlightClasses[highlightIndex]);
        highlightIndex = (highlightIndex + 1) % highlightClasses.length;

        const textCell = document.createElement("td");
        textCell.textContent = value;

        const deleteCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "削除";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", () => {
            row.remove();
        });

        deleteCell.appendChild(deleteButton);
        row.appendChild(textCell);
        row.appendChild(deleteCell);
        displayTable.appendChild(row);

        input.value = "";
    });

    colorButton.addEventListener("click", () => {
        document.body.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    });
});