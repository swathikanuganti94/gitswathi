// Step 1: Reference the elements explicitly declared in your HTML layout
const checkboxes = document.querySelectorAll('.food-items');
const selectedList = document.getElementById('Selected-List');

// Step 2: Define the layout logic function to refresh your unordered list
function refreshOrderSummary() {
    // Clear the current list content to avoid duplicating old entries
    selectedList.innerHTML = '';

    // Step 3: Loop through checkboxes to find which items are checked
    checkboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            // Build a new list item element for the unordered list
            const listItem = document.createElement('li');

            // Assign the checked item's value ("Pizza", "Burger", etc.) as the text
            listItem.textContent = checkbox.value;

            // Append the line item inside your <ul> container
            selectedList.appendChild(listItem);
        }
    });
}

// Step 4: Add change event listeners to execute the logic loop on every click
checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', refreshOrderSummary);
});
