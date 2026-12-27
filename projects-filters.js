const filterButtons = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project');
const filterContainer = document.querySelector('.filter-container');

// CREATE GLOBAL EMPTY STATE MESSAGE IN JS
const noResultsMsg = document.createElement('div');
noResultsMsg.id = 'no-results-message';
noResultsMsg.className = 'empty-filter-message';
noResultsMsg.innerHTML = `
    <h3>Hmm, nothing matches those filters!</h3>
    <p>Try clearing or mixing up your filters to discover more projects.</p>
`;

if (filterContainer) {
    filterContainer.insertAdjacentElement('afterend', noResultsMsg);
}

const selectedDomains = new Set();
const selectedSkills = new Set();

// LOAD SAVED FILTERS
function loadSavedFilters() {
    const savedFilters = JSON.parse(
        sessionStorage.getItem('portfolioFilters') || '{}'
    );

    selectedDomains.clear();
    selectedSkills.clear();

    (savedFilters.domains || []).forEach(filter =>
        selectedDomains.add(filter)
    );

    (savedFilters.skills || []).forEach(filter =>
        selectedSkills.add(filter)
    );
}

// UPDATE PROJECT VISIBILITY
function updateProjectFilters() {
    const isFiltering = selectedDomains.size > 0 || selectedSkills.size > 0;

    // Toggle flat unified layout (hides section headings via CSS)
    document.body.classList.toggle('is-filtering', isFiltering);

    projects.forEach(project => {
        const projectFilters = (project.dataset.filters || '')
            .split(' ')
            .filter(Boolean);

        // OR logic within Domain
        const matchesDomain =
            selectedDomains.size === 0 ||
            [...selectedDomains].some(filter =>
                projectFilters.includes(filter)
            );

        // OR logic within Skills
        const matchesSkills =
            selectedSkills.size === 0 ||
            [...selectedSkills].some(filter =>
                projectFilters.includes(filter)
            );

        // AND logic between Domain and Skills
        const matches = matchesDomain && matchesSkills;

        project.classList.toggle('hidden', !matches);
    });

    // Show global empty message only if zero projects match across the entire page
    const hasAnyVisible = document.querySelector('.project:not(.hidden)') !== null;
    noResultsMsg.style.display = hasAnyVisible ? 'none' : 'block';

    // UPDATE ACTIVE BUTTON STYLING
    filterButtons.forEach(button => {
        const filter = button.dataset.filter;
        const group = button.dataset.group;

        if (filter === 'all') {
            button.classList.toggle('active', !isFiltering);
        } else {
            const selectedSet = group === 'domain'
                ? selectedDomains
                : selectedSkills;

            button.classList.toggle('active', selectedSet.has(filter));
        }
    });

    // SAVE FILTERS
    sessionStorage.setItem('portfolioFilters', JSON.stringify({
        domains: [...selectedDomains],
        skills: [...selectedSkills]
    }));
}

// FILTER BUTTON CLICK EVENTS
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        const group = button.dataset.group;

        if (filter === 'all') {
            selectedDomains.clear();
            selectedSkills.clear();
        } else {
            const selectedSet = group === 'domain'
                ? selectedDomains
                : selectedSkills;

            if (selectedSet.has(filter)) {
                selectedSet.delete(filter);
            } else {
                selectedSet.add(filter);
            }
        }

        updateProjectFilters();
    });
});

// INITIAL RESTORE
loadSavedFilters();
updateProjectFilters();

// RESTORE AGAIN WHEN RETURNING TO THE PAGE
window.addEventListener('pageshow', () => {
    loadSavedFilters();
    updateProjectFilters();
});