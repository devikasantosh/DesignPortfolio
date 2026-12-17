const filterButtons = document.querySelectorAll('.filter-button');
const projects = document.querySelectorAll('.project');

// EMPTY STATE MESSAGE (one under each section heading)
const groups = document.querySelectorAll('.group');

groups.forEach(group => {
    const emptyMessage = document.createElement('div');
    emptyMessage.className = 'empty-filter-message';
    emptyMessage.innerHTML = `
        <h3>Hmm, nothing in this collection!</h3>
        <p>Try mixing up your filters to discover more projects.</p>
    `;
    group.appendChild(emptyMessage);
});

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

    // Show a section's message only when all of its projects are hidden
    groups.forEach(group => {
        const hasVisibleProjects =
            group.querySelector('.project:not(.hidden)') !== null;

        group.querySelector('.empty-filter-message').style.display =
            hasVisibleProjects ? 'none' : 'block';
    });

    // UPDATE ACTIVE BUTTON STYLING
    filterButtons.forEach(button => {

        const filter = button.dataset.filter;
        const group = button.dataset.group;

        if (filter === 'all') {
            button.classList.toggle(
                'active',
                selectedDomains.size === 0 && selectedSkills.size === 0
            );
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
