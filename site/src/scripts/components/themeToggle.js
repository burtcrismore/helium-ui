document.addEventListener("DOMContentLoaded", () => {
	const toggleButton = document.getElementById("theme-toggle");
	const sunIcon = document.querySelector("#theme-toggle .icon-sun");
	const moonIcon = document.querySelector("#theme-toggle .icon-moon");

	function updateIcons(theme) {
		toggleButton.setAttribute(
			"aria-label",
			theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
		);
		sunIcon.classList.toggle("none", theme === "dark");
		moonIcon.classList.toggle("none", theme === "light");
	}

	updateIcons(document.documentElement.dataset.theme);

	toggleButton.addEventListener("click", () => {
		const currentTheme = document.documentElement.getAttribute("data-theme");
		const newTheme = currentTheme === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-theme", newTheme);
		localStorage.setItem("theme", newTheme);
		updateIcons(newTheme);
	});
});