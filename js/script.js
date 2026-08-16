function addPledge() {
    const nameInput = document.getElementById("nameInput");
    const pledgeList = document.getElementById("pledgeList");

    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    const listItem = document.createElement("li");

    listItem.textContent = name + " took the Anti-Bullying Pledge!";

    pledgeList.appendChild(listItem);

    nameInput.value = "";
}

