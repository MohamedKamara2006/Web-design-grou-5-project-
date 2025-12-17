// Simple and robust JavaScript functionality

// ===== PLAYER PAGE FUNCTIONS =====

function displayAllPlayers() {
    const playerGrid = document.querySelector('.player-grid');
    if (!playerGrid) return;
    
    playerGrid.innerHTML = playersData.map(player => `
        <div class="card player-card">
            <div class="avatar-wrapper">
                <img 
                    src="${player.image}" 
                    alt="${player.name}"
                    class="avatar-img"
                    onerror="this.style.display='none'; this.parentElement.querySelector('.fallback-initials').style.display='flex'"
                >
                <div class="fallback-initials" style="display: none;">${player.name.split(' ').map(n => n[0]).join('')}</div>
            </div>
            <div class="card-content">
                <div class="player-name">${player.name}</div>
                <div class="position">${player.position}</div>
                <div class="player-age">Age: ${player.age}</div>
                <div class="stats">${player.stats.matches} Matches • ${player.stats.goals} Goals • ${player.stats.assists} Assists</div>
                <button class="btn view-button" onclick="viewPlayerProfile(${player.id})">View Profile</button>
            </div>
        </div>
    `).join('');
}

function filterAndDisplayPlayers() {
    const searchInput = document.querySelector('.search-input')?.value?.toLowerCase() || '';
    const filterBtn = document.querySelector('.dropbtn')?.textContent || 'Position ▼';
    const selectedPosition = filterBtn.includes('Position') ? 'all' : filterBtn.replace(' ▼', '');
    
    const playerGrid = document.querySelector('.player-grid');
    if (!playerGrid) return;
    
    const filtered = playersData.filter(player => {
        const matchesSearch = !searchInput || 
                            player.name.toLowerCase().includes(searchInput) || 
                            player.position.toLowerCase().includes(searchInput);
        const matchesPosition = selectedPosition === 'all' || player.position === selectedPosition;
        return matchesSearch && matchesPosition;
    });
    
    if (filtered.length === 0) {
        playerGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No players found matching your criteria.</p>';
        return;
    }
    
    playerGrid.innerHTML = filtered.map(player => `
        <div class="card player-card">
            <div class="avatar-wrapper">
                <img 
                    src="${player.image}" 
                    alt="${player.name}"
                    class="avatar-img"
                    onerror="this.style.display='none'; this.parentElement.querySelector('.fallback-initials').style.display='flex'"
                >
                <div class="fallback-initials" style="display: none;">${player.name.split(' ').map(n => n[0]).join('')}</div>
            </div>
            <div class="card-content">
                <div class="player-name">${player.name}</div>
                <div class="position">${player.position}</div>
                <div class="player-age">Age: ${player.age}</div>
                <div class="stats">${player.stats.matches} Matches • ${player.stats.goals} Goals • ${player.stats.assists} Assists</div>
                <button class="btn view-button" onclick="viewPlayerProfile(${player.id})">View Profile</button>
            </div>
        </div>
    `).join('');
}

function viewPlayerProfile(playerId) {
    const player = playersData.find(p => p.id === playerId);
    if (!player) {
        alert('Player not found');
        return;
    }
    
    let modal = document.getElementById('playerModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'playerModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
        
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                closePlayerModal();
            }
        });
    }
    
    modal.innerHTML = `
        <div class="modal-content player-profile-modal">
            <span class="close" onclick="closePlayerModal()">&times;</span>
            <div class="profile-header">
                <img src="${player.image}" alt="${player.name}" class="profile-image" 
                     onerror="this.style.display='none'">
                <div class="profile-info">
                    <h2>${player.name}</h2>
                    <p class="profile-position">${player.position}</p>
                    <p class="profile-detail">Age: ${player.age} | Nationality: ${player.nationality}</p>
                    <p class="profile-bio">${player.bio}</p>
                </div>
            </div>
            
            <div class="profile-stats">
                <h3>Statistics</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${player.stats.matches}</div>
                        <div class="stat-label">Matches</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${player.stats.goals}</div>
                        <div class="stat-label">Goals</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${player.stats.assists}</div>
                        <div class="stat-label">Assists</div>
                    </div>
                    ${player.stats.cleanSheets ? `
                    <div class="stat-item">
                        <div class="stat-value">${player.stats.cleanSheets}</div>
                        <div class="stat-label">Clean Sheets</div>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <div class="club-history">
                <h3>Club History</h3>
                <div class="history-list">
                    ${player.clubHistory.map(club => `
                        <div class="history-item">
                            <div class="club-name">${club.club}</div>
                            <div class="club-years">${club.years}</div>
                            <div class="club-appearances">${club.appearances} appearances</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closePlayerModal() {
    const modal = document.getElementById('playerModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ===== MATCHES PAGE FUNCTIONS =====

function displayMatches(type = 'upcoming') {
    const matchesGrid = document.querySelector('.matches-grid');
    if (!matchesGrid) return;
    
    const matches = type === 'upcoming' ? matchesData.upcoming : matchesData.results;
    const matchNav = document.querySelector('.match-nav');
    
    // Update active tab
    if (matchNav) {
        const links = matchNav.querySelectorAll('a');
        links.forEach(link => {
            link.classList.remove('active');
            if (type === 'upcoming' && link.textContent.includes('Upcoming')) {
                link.classList.add('active');
            } else if (type === 'results' && link.textContent.includes('Results')) {
                link.classList.add('active');
            }
        });
    }
    
    matchesGrid.innerHTML = matches.map(match => {
            if (type === 'upcoming') {
            return `
                <div class="card match-card">
                    <div class="team" data-team="${match.homeTeam}">
                        <img src="${match.homeImage}" alt="${match.homeTeam}">
                        <div>${match.homeTeam}</div>
                    </div>
                    <div class="vs">VS</div>
                    <div class="team" data-team="${match.awayTeam}">
                        <img src="${match.awayImage}" alt="${match.awayTeam}">
                        <div>${match.awayTeam}</div>
                    </div>
                    <div style="grid-column: 1/-1; text-align: center; padding-top: 10px;">
                        <div class="match-date">${match.date} • ${match.time}</div>
                        <div style="font-size: 0.85em; color: #666; margin-top: 5px;">${match.stadium}</div>
                    </div>
                </div>
            `;
        } else {
            // Score handling: show placeholder if missing and highlight winner
            const homeScoreRaw = (typeof match.homeScore === 'number') ? match.homeScore : null;
            const awayScoreRaw = (typeof match.awayScore === 'number') ? match.awayScore : null;
            const homeScore = homeScoreRaw !== null ? homeScoreRaw : '–';
            const awayScore = awayScoreRaw !== null ? awayScoreRaw : '–';

            let homeWinner = false;
            let awayWinner = false;
            if (homeScoreRaw !== null && awayScoreRaw !== null) {
                if (homeScoreRaw > awayScoreRaw) homeWinner = true;
                else if (awayScoreRaw > homeScoreRaw) awayWinner = true;
            }

            const scoreLabel = (homeScoreRaw !== null && awayScoreRaw !== null) ? '<div class="score-label">FT</div>' : '';

            return `
                <div class="card match-card">
                    <div class="team ${homeWinner ? 'winner' : ''}" data-team="${match.homeTeam}">
                        <img src="${match.homeImage}" alt="${match.homeTeam}">
                        <div>${match.homeTeam}</div>
                    </div>
                    <div class="score">
                        <span class="score-num">${homeScore}</span>
                        <span class="score-sep"> - </span>
                        <span class="score-num">${awayScore}</span>
                        ${scoreLabel}
                    </div>
                    <div class="team ${awayWinner ? 'winner' : ''}" data-team="${match.awayTeam}">
                        <img src="${match.awayImage}" alt="${match.awayTeam}">
                        <div>${match.awayTeam}</div>
                    </div>
                    <div style="grid-column: 1/-1; text-align: center; padding-top: 10px;">
                        <div class="match-date">${match.date}</div>
                        <div style="font-size: 0.85em; color: #666; margin-top: 5px;">${match.competition}</div>
                    </div>
                </div>
            `;
        }
    }).join('');

    // Team clicks are intentionally inactive per user request (no modal on team click)
}

// ===== INITIALIZATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Initialize players page
    const playersPage = document.querySelector('.players-page');
    if (playersPage) {
        // Initial display
        displayAllPlayers();
        
        // Search input handler
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', filterAndDisplayPlayers);
            searchInput.addEventListener('keyup', filterAndDisplayPlayers);
            // When user presses Enter, run search and auto-refresh after 8s
            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    filterAndDisplayPlayers();
                    // Auto-refresh to full list after 8 seconds
                    if (window._autoRefreshTimeout) clearTimeout(window._autoRefreshTimeout);
                    window._autoRefreshTimeout = setTimeout(() => {
                        displayAllPlayers();
                        const btn = document.querySelector('.dropbtn');
                        if (btn) btn.textContent = 'Position ▼';
                        if (searchInput) searchInput.value = '';
                    }, 8000);
                }
            });
        }
        
        // Position dropdown handler
        const dropdownLinks = document.querySelectorAll('.dropdown-content a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const position = this.textContent.trim();
                const btn = document.querySelector('.dropbtn');
                if (btn) {
                    btn.textContent = position === 'all' ? 'Position ▼' : position + ' ▼';
                }
                filterAndDisplayPlayers();
            });
        });
        // Reset button: clear search and filters, redisplay all players
        const resetBtn = document.getElementById('resetFilters');
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                const searchInput = document.querySelector('.search-input');
                if (searchInput) searchInput.value = '';
                const btn = document.querySelector('.dropbtn');
                if (btn) btn.textContent = 'Position ▼';
                if (window._autoRefreshTimeout) clearTimeout(window._autoRefreshTimeout);
                displayAllPlayers();
            });
        }
    }
    
    // Initialize matches page
    const matchesPage = document.querySelector('.matches-page');
    if (matchesPage) {
        // Initial display
        displayMatches('upcoming');
        // League table removed — no rendering required
        
        // Tab navigation
        const matchNav = document.querySelector('.match-nav');
        if (matchNav) {
            const links = matchNav.querySelectorAll('a');
            if (links.length >= 2) {
                links[0].addEventListener('click', (e) => {
                    e.preventDefault();
                    displayMatches('upcoming');
                });
                links[1].addEventListener('click', (e) => {
                    e.preventDefault();
                    displayMatches('results');
                });
            }
        }
    }

    // Initialize contact page: handle contact form submission
    const contactPage = document.querySelector('.contact-page');
    if (contactPage) {
        const contactForm = document.getElementById('contactForm');
        const successEl = document.getElementById('contactSuccess');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const first = (document.getElementById('firstName') || {}).value?.trim() || '';
                const last = (document.getElementById('lastName') || {}).value?.trim() || '';
                const email = (document.getElementById('email') || {}).value?.trim() || '';
                const message = (document.getElementById('message') || {}).value?.trim() || '';
                const consent = (document.getElementById('consent') || {}).checked || false;

                if (!first || !last || !email || !message) {
                    if (successEl) {
                        successEl.style.display = 'block';
                        successEl.style.backgroundColor = '#fdecea';
                        successEl.style.color = '#8a1f1f';
                        successEl.textContent = 'Please fill in all required fields.';
                        setTimeout(() => {
                            successEl.style.display = 'none';
                            successEl.style.backgroundColor = '';
                            successEl.style.color = '';
                            successEl.textContent = "Thanks — we'll be in touch soon.";
                        }, 3000);
                    } else {
                        alert('Please fill in all required fields.');
                    }
                    return;
                }

                // Simulate sending: save to localStorage and show success message
                try {
                    const payload = { first, last, email, message, consent, ts: Date.now() };
                    if (window.localStorage) {
                        const prior = JSON.parse(localStorage.getItem('contacts') || '[]');
                        prior.push(payload);
                        localStorage.setItem('contacts', JSON.stringify(prior));
                    }
                } catch (err) {
                    // ignore storage errors
                }

                if (successEl) {
                    successEl.style.display = 'block';
                    successEl.style.backgroundColor = '#e9f7ee';
                    successEl.style.color = '#1b6b2b';
                    successEl.textContent = "Thanks — we'll be in touch soon.";
                } else {
                    alert('Thanks — we\'ll be in touch soon.');
                }

                // clear form
                contactForm.reset();
                // hide success after a short delay
                setTimeout(() => {
                    if (successEl) successEl.style.display = 'none';
                }, 4500);
            });
        }
    }
});

// Close modal when pressing Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePlayerModal();
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('playerModal');
    if (modal && event.target === modal) {
        closePlayerModal();
    }
});

// ===== TEAM / STAFF MODALS =====
function showTeamInfo(teamName) {
    const team = (typeof teamsData !== 'undefined') ? teamsData.find(t => t.name === teamName) : null;
    if (!team) {
        alert('Team information not available');
        return;
    }

    let modal = document.getElementById('teamModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'teamModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
        modal.addEventListener('click', function(e) { if (e.target === this) modal.style.display = 'none'; });
    }

    const form = (team.recentForm || []).map(s => `<span class="form-pill">${s}</span>`).join(' ');

    modal.innerHTML = `
        <div class="modal-content team-modal">
            <span class="close" onclick="document.getElementById('teamModal').style.display='none'">&times;</span>
            <div class="team-header">
                <img src="${team.image}" alt="${team.name}" class="team-large">
                <div class="team-info">
                    <h2>${team.name}</h2>
                    <p><strong>Coach:</strong> ${team.coach}</p>
                    <p><strong>Stadium:</strong> ${team.stadium}</p>
                    <p>${team.description}</p>
                    <div class="recent-form">Form: ${form}</div>
                </div>
            </div>
        </div>
    `;
    modal.style.display = 'block';
}

function viewStaffMember(index) {
    const staff = (typeof agencyDetails !== 'undefined') ? agencyDetails.staff[index] : null;
    if (!staff) return alert('Staff info not available');

    let modal = document.getElementById('staffModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'staffModal';
        modal.className = 'modal';
        document.body.appendChild(modal);
        modal.addEventListener('click', function(e) { if (e.target === this) modal.style.display = 'none'; });
    }

    modal.innerHTML = `
        <div class="modal-content staff-modal">
            <span class="close" onclick="document.getElementById('staffModal').style.display='none'">&times;</span>
            <h2>${staff.name}</h2>
            <p><strong>${staff.role}</strong></p>
            <p>${staff.specialization || ''}</p>
            <p>Contact: ${agencyDetails.email}</p>
            <p>Bio: Experienced professional focused on ${staff.specialization} and player support.</p>
        </div>
    `;
    modal.style.display = 'block';
}

