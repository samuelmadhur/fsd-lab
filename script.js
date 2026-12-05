
const form = document.getElementById("survey");
const KEY = "surveyResponses";

// Load saved data
function getData() {
    try {
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
        return [];
    }
}

// Submit survey
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        rating: document.getElementById("rating").value,
        recommend: document.querySelector(
            'input[name="recommend"]:checked'
        )?.value,
        feedback: document.getElementById("feedback").value.trim(),
        date: new Date().toLocaleString()
    };

    const responses = getData();
    responses.push(data);

    localStorage.setItem(KEY, JSON.stringify(responses));

    document.getElementById("message").textContent =
        "Survey submitted successfully!";

    form.reset();
});

// Display JSON
function showData() {
    document.getElementById("output").textContent =
        JSON.stringify(getData(), null, 2);
}

// Download JSON file
function downloadData() {
    const blob = new Blob(
        [JSON.stringify(getData(), null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "survey-data.json";
    a.click();

    URL.revokeObjectURL(url);
}
