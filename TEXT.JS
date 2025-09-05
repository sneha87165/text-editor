document.getElementById('translateBtn').addEventListener('click', async function() {
    const inputText = document.getElementById('inputText').value.trim();
    const language = document.getElementById('language').value;
    const output = document.getElementById('output');

    if (!inputText) {
        output.value = "Please enter text to translate.";
        return;
    }

    output.value = "Translating...";

    try {
        const response = await fetch('https://libretranslate.de/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                q: inputText,
                source: 'en',
                target: language,
                format: 'text'
            })
        });

        if (!response.ok) {
            output.value = "API error: " + response.status + " " + response.statusText;
            return;
        }

        const data = await response.json();

        if (data.error) {
            output.value = "Translation error: " + data.error;
        } else if (data.translatedText) {
            output.value = data.translatedText;
        } else {
            output.value = "Translation failed. Please try again.";
        }
    } catch (error) {
        output.value = "Network error: " + error.message + "\nIf this keeps happening, try using a different network or check the API status.";
    }
});

document.getElementById('searchBtn').addEventListener('click', function() {
    const editor = document.getElementById('editor');
    const searchBox = document.getElementById('searchBox');
    const searchResult = document.getElementById('searchResult');
    const highlightedResult = document.getElementById('highlightedResult');
    const text = editor.value;
    const query = searchBox.value.trim();

    if (!query) {
        searchResult.textContent = "Please enter a word to search.";
        highlightedResult.innerHTML = "";
        return;
    }

    // Count occurrences (case-insensitive)
    const regex = new RegExp(`(${query})`, 'gi');
    const matches = text.match(regex);
    if (matches) {
        searchResult.textContent = `"${query}" found ${matches.length} time(s).`;
        highlightedResult.innerHTML = text.replace(regex, '<mark>$1</mark>');
    } else {
        searchResult.textContent = `"${query}" not found.`;
        highlightedResult.innerHTML = text;
    }
});

document.getElementById('clearBtn').addEventListener('click', function() {
    document.getElementById('editor').value = '';
    document.getElementById('searchBox').value = '';
    document.getElementById('searchResult').textContent = '';
    document.getElementById('highlightedResult').innerHTML = '';
    document.getElementById('wordCount').textContent = '';
});

// Word count feature
document.getElementById('editor').addEventListener('input', function() {
    const text = this.value.trim();
    const wordCount = text ? text.split(/\s+/).length : 0;
    document.getElementById('wordCount').textContent = "Words: " + wordCount;
});