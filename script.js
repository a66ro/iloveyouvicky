const quoteParagraph = document.getElementById("quote")
const button = document.getElementById("refresh")
const buttonStateOriginal = button.innerText;


async function loadQuotes() {
	try {
		const response = await fetch('./love_quotes_es.json');
		const dQuotes = await response.json();
		renderQuotes(dQuotes);

	} catch (error) {
		console.error("Could not load the JSON array:", error);
	}
}

function renderQuotes(arrayQuotes) {
	let buttonState = button.innerText
	let randomIndex = Math.floor(Math.random() * arrayQuotes.length)
	if (buttonState == buttonStateOriginal) {
		// console.log(arrayQuotes)
		// console.log(arrayQuotes[Math.floor(Math.random() * arrayQuotes.length)])
		button.innerText = "Refrescar :3"
		quoteParagraph.innerText = arrayQuotes[randomIndex]
	} else {
		quoteParagraph.innerText = arrayQuotes[randomIndex]
	}
}

button.onclick = () => {
	loadQuotes()
}
