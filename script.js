function translateText(){

    let text = document.getElementById("inputText").value;

    if(text.trim() === ""){
        alert("Please enter some text.");
        return;
    }

    // Dummy translation
    document.getElementById("result").innerHTML =
        "ISL Translation: " + text;
}