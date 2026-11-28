		const form = document.getElementById('eventForm');
		const list = document.getElementById('events');
		let events = JSON.parse(localStorage.getItem('events') || '[]');

		function showEvents() {
			list.replaceChildren();
			if (events.length === 0) {
				list.textContent = 'No events added yet.';
				list.className = 'muted';
				return;
			}
			list.className = '';
			events.forEach((item, index) => {
				const card = document.createElement('article');
				card.className = 'event';
				const title = document.createElement('h3');
				title.textContent = item.name;
				const details = document.createElement('p');
				details.textContent = item.date + ' · ' + item.location;
				card.append(title, details);
				if (item.description) {
					const description = document.createElement('p');
					description.textContent = item.description;
					card.append(description);
				}
				const remove = document.createElement('button');
				remove.type = 'button';
				remove.className = 'delete';
				remove.textContent = 'Delete';
				remove.addEventListener('click', () => {
					events.splice(index, 1);
					saveEvents();
				});
				card.append(remove);
				list.append(card);
			});
		}

		function saveEvents() {
			localStorage.setItem('events', JSON.stringify(events));
			showEvents();
		}

		form.addEventListener('submit', (event) => {
			event.preventDefault();
			events.push({
				name: document.getElementById('name').value.trim(),
				date: document.getElementById('date').value,
				location: document.getElementById('location').value.trim(),
				description: document.getElementById('description').value.trim()
			});
			saveEvents();
			form.reset();
		});

		showEvents();
	<script src="script.js"></script>