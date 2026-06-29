// This function checks if the input values are valid
function isValidInput(rows, cols) {
    // Returns true if both rows and cols are numbers between 1 and 15
    return !isNaN(rows) && !isNaN(cols) && rows >= 1 && rows <= 15 && cols >= 1 && cols <= 15;
}

// This function is called when the "Generate Table" button is clicked
function drawTable() {
    // Get input values for rows and columns 
    let rows = parseInt(document.getElementById("rows").value);
    let cols = parseInt(document.getElementById("cols").value);

    // This is the div where the table will be displayed
    let container = document.getElementById("table-container");

    // Validate input using the helper function
    if (!isValidInput(rows, cols)) {
        alert("Please enter numbers between 1 and 15."); 
        return; // Stop execution if input is invalid
    }

    // This clears the table the new one can appear
    // At a time only one table will be generated
    container.innerHTML = "";

    // This creates the actual table
    let table = document.createElement("table");

    // This loops through the rows depending on the number entered
    for (let r = 1; r <= rows; r++) {
        // Create a new row
        let row = document.createElement("tr");

        // This loops through the columns depending on the number entered   
        for (let c = 1; c <= cols; c++) {
            // Create a new cell
            let cell = document.createElement("td");

            // Multiply row and column numbers 
            cell.textContent = r * c;

            // Add the cell to the current row
            row.appendChild(cell);
        }

        // Add the row to the table
        table.appendChild(row);
    }

    // Add the completed table to the container div
    container.appendChild(table);
    // 
        setTimeout(() => addRow(r + 1), 2000); // 500ms = half a second per row
}
