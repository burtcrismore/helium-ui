document.querySelectorAll(".component-example__details").forEach((details, index) => {
	const panels = details.querySelectorAll(".component-example__tabpanel");
	const copy = details.querySelector(".component-example__copy");
	const [copyIcon, checkIcon] = copy.children;
	const status = details.querySelector('[role="status"]');
	let active = 0;
	let timer;
	let request = 0;

	function resetFeedback() {
		clearTimeout(timer);
		copyIcon.hidden = false;
		checkIcon.hidden = true;
		status.textContent = "";
		status.classList.add("sr-only");
	}

	copy.hidden = false;
	copy.addEventListener("click", async () => {
		resetFeedback();
		const current = ++request;
		const code = panels[active].querySelector("code").textContent;

		try {
			await navigator.clipboard.writeText(code);
		} catch {
			if (current !== request) return;
			status.classList.remove("sr-only");
			status.textContent = "Copy failed. Select the code and copy it manually.";
			return;
		}

		if (current !== request) return;
		copyIcon.hidden = true;
		checkIcon.hidden = false;
		status.textContent = "Code copied.";
		timer = setTimeout(resetFeedback, 2000);
	});

	const tablist = details.querySelector(".component-example__tabs");
	if (!tablist) return;

	const tabs = tablist.querySelectorAll("button");
	tablist.setAttribute("role", "tablist");
	details.querySelectorAll(".component-example__label").forEach(label => {
		label.hidden = true;
	});

	function selectTab(selected) {
		request++;
		resetFeedback();
		active = selected;
		copy.setAttribute("aria-label", `Copy ${tabs[active].textContent} code`);

		tabs.forEach((tab, i) => {
			const selectedTab = i === active;
			tab.setAttribute("aria-selected", String(selectedTab));
			tab.tabIndex = selectedTab ? 0 : -1;
			panels[i].hidden = !selectedTab;
		});
	}

	tabs.forEach((tab, i) => {
		const id = `component-example-${index}-${i}`;
		const panel = panels[i];
		tab.id = `${id}-tab`;
		panel.id = `${id}-panel`;
		tab.setAttribute("role", "tab");
		tab.setAttribute("aria-controls", panel.id);
		panel.setAttribute("role", "tabpanel");
		panel.setAttribute("aria-labelledby", tab.id);

		tab.addEventListener("click", () => selectTab(i));
		tab.addEventListener("keydown", event => {
			const keys = {
				ArrowLeft: (i + tabs.length - 1) % tabs.length,
				ArrowRight: (i + 1) % tabs.length,
				Home: 0,
				End: tabs.length - 1
			};
			if (!Object.hasOwn(keys, event.key)) return;
			event.preventDefault();
			selectTab(keys[event.key]);
			tabs[active].focus();
		});
	});

	selectTab(0);
	tablist.hidden = false;
});
