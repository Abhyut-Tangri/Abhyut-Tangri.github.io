document.addEventListener('DOMContentLoaded', () => {
  // Skip link functionality
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(e.target.hash);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus();
      }
    });
  }

  // --- Search & Filtering (Smart FAQ) ---
  const searchInput = document.querySelector('#search-faq');
  const items = document.querySelectorAll('.filterable-item');

  if (searchInput && items.length > 0) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // --- Directory Search Functionality ---
  const directorySearchInput = document.getElementById('search-directory');
  if (directorySearchInput) {
    directorySearchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const directoryItems = document.querySelectorAll('.directory-card');
      directoryItems.forEach(item => {
        const searchTerm = item.getAttribute('data-search-term');
        if (searchTerm.includes(query)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // --- Dynamic Calendar Generation (Example, could be more complex) ---
  const calendarContainer = document.querySelector('#calendar-grid');
  if (calendarContainer) {
    const events = {{ site.data.events | jsonify }};
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    let calendarHTML = `
      <div class="calendar-header">
        <h2>${today.toLocaleString('default', { month: 'long' })} ${currentYear}</h2>
      </div>
      <div class="calendar-weekdays">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>
      <div class="calendar-days">
    `;

    for (let i = 0; i < firstDay; i++) {
      calendarHTML += '<div></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getDate() === day && eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
      });

      let eventsList = '';
      if (dayEvents.length > 0) {
        eventsList = '<ul>' + dayEvents.map(e => `<li><a href="#event-${e.id}">${e.title}</a></li>`).join('') + '</ul>';
      }

      calendarHTML += `<div class="calendar-day">${day}${eventsList}</div>`;
    }

    calendarHTML += '</div>';
    calendarContainer.innerHTML = calendarHTML;
  }
});