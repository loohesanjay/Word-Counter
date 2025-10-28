
const textInput = document.getElementById('text-input');
const wordCountDisplay = document.getElementById('word-count');


function updateWordCount() {

    const text = textInput.value;


    const trimmedText = text.trim();

    if (trimmedText === "") {
        wordCountDisplay.textContent = 0;
        return;
    }


    const words = trimmedText.split(/\s+/);


    const count = words.length;


    wordCountDisplay.textContent = count;
}

textInput.addEventListener('input', updateWordCount);

updateWordCount();