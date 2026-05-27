function addRecommendation() {
    var text = document.getElementById("newRecommendation").value;

    if (text === "") {
        alert("Please enter a recommendation.");
        return;
    }

    var list = document.getElementById("recommendationList");
    var li = document.createElement("li");
    li.textContent = text;

    list.appendChild(li);

    alert("Thank you! Your recommendation has been added.");

    document.getElementById("newRecommendation").value = "";
}
