// anime-script.js
document.addEventListener('DOMContentLoaded', function() {
    // Anime data from your list
    const animeData = [
        { id: 1, title: "ORESUKI Are you the only one who loves me?", url: "https://myanimelist.net/anime/38483", new: false },
        { id: 2, title: "Raven of the Inner Palace", url: "https://myanimelist.net/anime/50590", new: true },
        { id: 3, title: "The Millionaire Detective – Balance: UNLIMITED", url: "https://myanimelist.net/anime/41120", new: false },
        { id: 4, title: "Good Luck Girl!", url: "https://myanimelist.net/anime/13535", new: false },
        { id: 5, title: "Radiant", url: "https://myanimelist.net/anime/37202", new: false },
        { id: 6, title: "When Supernatural Battles Became Commonplace", url: "https://myanimelist.net/anime/25159", new: false },
        { id: 7, title: "No-Rin", url: "https://myanimelist.net/anime/18095", new: false },
        { id: 8, title: "Utawarerumono: The False Faces", url: "https://myanimelist.net/anime/30901", new: false },
        { id: 9, title: "Interspecies Reviewers", url: "https://myanimelist.net/anime/40010", new: false },
        { id: 10, title: "Class President is a Maid!", url: "https://myanimelist.net/anime/7054", new: false },
        { id: 11, title: "Life With an Ordinary Guy Who Reincarnated Into a Total Fantasy Knockout", url: "https://myanimelist.net/anime/48997", new: true },
        { id: 12, title: "Drifting Home", url: "https://myanimelist.net/anime/49938", new: true },
        { id: 13, title: "Spriggan (ONA)", url: "https://myanimelist.net/anime/39489", new: false },
        { id: 14, title: "Loving Yamada at Lv999", url: "https://myanimelist.net/anime/53126", new: true },
        { id: 15, title: "Yona of the Dawn", url: "https://myanimelist.net/anime/25013", new: false },
        { id: 16, title: "Oreshura", url: "https://myanimelist.net/anime/14749", new: false },
        { id: 17, title: "My Dress-Up Darling Season 2", url: "https://myanimelist.net/anime/53065", new: true },
        { id: 18, title: "The Fragrant Flower Blooms with Dignity", url: "https://myanimelist.net/anime/59845", new: true },
        { id: 19, title: "Wandering Witch: The Journey of Elaina", url: "https://myanimelist.net/anime/40571", new: false },
        { id: 20, title: "Can a Boy and Girl Friendship Hold Up? (No, It Can't!!)", url: "https://myanimelist.net/anime/52709", new: true },
        { id: 21, title: "Magi: Adventure of Sinbad", url: "https://myanimelist.net/anime/31741", new: false },
        { id: 22, title: "Rail Wars!", url: "https://myanimelist.net/anime/23309", new: false },
        { id: 23, title: "Peter Grill and the Philosopher's Time", url: "https://myanimelist.net/anime/40436", new: false },
        { id: 24, title: "Nande Koko ni Sensei ga!?", url: "https://myanimelist.net/anime/38397", new: false },
        { id: 25, title: "Medaka Box", url: "https://myanimelist.net/anime/11761", new: false },
        { id: 26, title: "Majikoi: Oh! Samurai Girls", url: "https://myanimelist.net/anime/10213", new: false },
        { id: 27, title: "Kiss x Sis", url: "https://myanimelist.net/anime/5042", new: false },
        { id: 28, title: "Keijo!!!!!!!!", url: "https://myanimelist.net/anime/32686", new: false },
        { id: 29, title: "Hensuki: Are you willing to fall in love with a pervert, as long as she's a cutie?", url: "https://myanimelist.net/anime/39326", new: false },
        { id: 30, title: "BASTARD!! Heavy Metal, Dark Fantasy", url: "https://myanimelist.net/anime/50953", new: true },
        { id: 31, title: "And you thought there is never a girl online?", url: "https://myanimelist.net/anime/31404", new: false },
        { id: 32, title: "Akiba's Trip The Animation", url: "https://myanimelist.net/anime/34051", new: false },
        { id: 33, title: "Absolute Duo", url: "https://myanimelist.net/anime/25397", new: false },
        { id: 34, title: "Beyond the Boundary", url: "https://myanimelist.net/anime/18153", new: false },
        { id: 35, title: "Tamako Market", url: "https://myanimelist.net/anime/16417", new: false },
        { id: 36, title: "Call of the Night", url: "https://myanimelist.net/anime/50346", new: true },
        { id: 37, title: "High School DxD", url: "https://myanimelist.net/anime/11617", new: false },
        { id: 38, title: "Spice and Wolf: Merchant Meets the Wise Wolf", url: "https://myanimelist.net/anime/51122", new: true },
        { id: 39, title: "Fairy Tail Series 2", url: "https://myanimelist.net/anime/22043", new: false }
    ];

    // DOM elements
    const animeList = document.getElementById('anime-list');
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const totalCount = document.getElementById('total-count');
    const totalAnime = document.getElementById('total-anime');
    const readyCount = document.getElementById('ready-count');
    const emptyState = document.getElementById('empty-state');
    const randomPickBtn = document.getElementById('random-pick-btn');
    const randomResult = document.getElementById('random-result');

    // Initialize the page
    let filteredAnime = [...animeData];
    renderAnimeList(filteredAnime);
    updateStats();

    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterAnime(searchTerm);
    });

    // Filter buttons functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            applyFilter(filter);
        });
    });

    // Random picker functionality
    randomPickBtn.addEventListener('click', function() {
        pickRandomAnime();
    });

    // Function to filter anime based on search term
    function filterAnime(searchTerm) {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        
        if (!searchTerm) {
            applyFilter(activeFilter);
            return;
        }
        
        filteredAnime = animeData.filter(anime => 
            anime.title.toLowerCase().includes(searchTerm)
        );
        
        renderAnimeList(filteredAnime);
        updateStats();
        toggleEmptyState();
    }

    // Function to apply filter
    function applyFilter(filter) {
        const searchTerm = searchInput.value.toLowerCase();
        
        if (filter === 'all') {
            filteredAnime = searchTerm ? 
                animeData.filter(anime => anime.title.toLowerCase().includes(searchTerm)) : 
                [...animeData];
        } else if (filter === 'new') {
            filteredAnime = animeData.filter(anime => anime.new);
            if (searchTerm) {
                filteredAnime = filteredAnime.filter(anime => 
                    anime.title.toLowerCase().includes(searchTerm)
                );
            }
        } else if (filter === 'random') {
            pickRandomAnime();
            return;
        }
        
        renderAnimeList(filteredAnime);
        updateStats();
        toggleEmptyState();
    }

    // Function to render anime list
    function renderAnimeList(animeArray) {
        animeList.innerHTML = '';
        
        animeArray.forEach(anime => {
            const animeItem = document.createElement('div');
            animeItem.className = `anime-item ${anime.new ? 'new' : ''}`;
            
            animeItem.innerHTML = `
                <h3 class="anime-title">
                    <a href="${anime.url}" target="_blank">${anime.title}</a>
                </h3>
                <p class="anime-url">
                    <a href="${anime.url}" target="_blank">${anime.url}</a>
                </p>
                <div class="anime-actions">
                    <button class="watch-btn" data-id="${anime.id}">
                        <i class="fas fa-play"></i> Mark as Watching
                    </button>
                    <span class="anime-id">ID: ${anime.id}</span>
                </div>
            `;
            
            animeList.appendChild(animeItem);
        });
        
        // Add event listeners to watch buttons
        document.querySelectorAll('.watch-btn').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                markAsWatching(id);
            });
        });
    }

    // Function to update statistics
    function updateStats() {
        totalCount.textContent = filteredAnime.length;
        totalAnime.textContent = animeData.length;
        
        const newAnimeCount = animeData.filter(anime => anime.new).length;
        readyCount.textContent = newAnimeCount;
    }

    // Function to toggle empty state
    function toggleEmptyState() {
        if (filteredAnime.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
        }
    }

    // Function to mark anime as watching
    function markAsWatching(id) {
        const anime = animeData.find(a => a.id === id);
        if (anime) {
            alert(`Added "${anime.title}" to your "Currently Watching" list!`);
            
            // In a real app, you would update a database or local storage here
        }
    }

    // Function to pick a random anime
    function pickRandomAnime() {
        if (filteredAnime.length === 0) {
            randomResult.innerHTML = `<p>No anime available to pick from. Try changing your filter or search.</p>`;
            randomResult.classList.add('show');
            return;
        }
        
        const randomIndex = Math.floor(Math.random() * filteredAnime.length);
        const randomAnime = filteredAnime[randomIndex];
        
        randomResult.innerHTML = `
            <h4>Your next anime to watch is:</h4>
            <p><strong>${randomAnime.title}</strong></p>
            <p><a href="${randomAnime.url}" target="_blank">View on MyAnimeList</a></p>
            <button class="watch-btn" style="margin-top: 10px;" data-id="${randomAnime.id}">
                <i class="fas fa-play"></i> Start Watching Now
            </button>
        `;
        
        randomResult.classList.add('show');
        
        // Add event listener to the new watch button
        randomResult.querySelector('.watch-btn').addEventListener('click', function() {
            markAsWatching(randomAnime.id);
        });
    }

    // Initialize with some "new" anime marked (for demo purposes)
    // In a real app, this would be based on actual data
    function markNewAnime() {
        // Already marked in the data array
        console.log("New anime marked in the data array");
    }

    // Initial setup
    markNewAnime();
});