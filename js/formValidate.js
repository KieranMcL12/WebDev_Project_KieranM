function validateForm() {
	let firstName = document.forms["contactForm"]["firstName"].value;

	let matchPattern = firstName.match(/\d+/g);

	if (matchPattern != null) {
		alert("Please don't include numbers!");
	}
}