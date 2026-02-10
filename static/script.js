document.getElementById("button").addEventListener("click", predictSpam);
function reset(){
    document.getElementById("user_input").value="";
    document.getElementById("res").innerText="";

}
function predictSpam() {
  const input = document.getElementById("user_input");
  const result = document.getElementById("res");

  const text = input.value;

  if (text.trim() === "") {
    alert("Please enter some text");
    return;
  }

  const originalText = text;

  input.value = "Processing...";
  input.disabled = true;
  result.innerText = "";

  fetch("/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text: originalText })
  })
  .then(async response => {
    const responseText = await response.text();
    if (!responseText) {
      throw new Error("Empty response from server");
    }
    return JSON.parse(responseText);
  })
  .then(data => {
    input.value = originalText;
    input.disabled = false;

    if (data.error) {
      result.innerText = data.error;
      return;
    }

    result.innerText =
      `Prediction: ${data.prediction}\nSpam Probability: ${data.spam_probability.toFixed(2)}`;
  })
  .catch(error => {
    input.value = originalText;
    input.disabled = false;

    console.error(error);
    result.innerText = "Server error. Please try again.";
  });
}