const movies = [
    {
        id: 1,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        genre: "Sci-Fi",
        poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "Action",
        poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
    },
    {
        id: 3,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: "Sci-Fi",
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
    },
    {
        id: 4,
        title: "Blade Runner 2049",
        year: 2017,
        rating: 8.0,
        genre: "Sci-Fi",
        poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years."
    },
    {
        id: 5,
        title: "The Grand Budapest Hotel",
        year: 2014,
        rating: 8.1,
        genre: "Comedy",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "A writer encounters the owner of a declining high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years under an exceptional concierge."
    },
    {
        id: 6,
        title: "Mad Max: Fury Road",
        year: 2015,
        rating: 8.1,
        genre: "Action",
        poster: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max."
    }
];

const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('movie-search');
const modal = document.getElementById('movie-modal');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.querySelector('.close-btn');

function displayMovies(moviesList) {
    moviesGrid.innerHTML = '';
    moviesList.forEach((movie, index) => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        movieCard.style.animationDelay = `${index * 0.1}s`;
        
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <span>${movie.rating}</span>
                    <span style="color: #888; font-size: 0.8rem; margin-left: 10px;">${movie.year}</span>
                </div>
            </div>
        `;
        
        movieCard.addEventListener('click', () => showMovieDetails(movie));
        moviesGrid.appendChild(movieCard);
    });
}

function showMovieDetails(movie) {
    modalDetails.innerHTML = `
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <img src="${movie.poster}" style="width: 300px; border-radius: 10px;">
            <div style="flex: 1; min-width: 300px;">
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${movie.title}</h2>
                <p style="color: var(--accent-color); font-weight: 600; margin-bottom: 1rem;">${movie.genre} | ${movie.year} | ⭐ ${movie.rating}</p>
                <p style="line-height: 1.6; color: #ccc;">${movie.description}</p>
                <button style="margin-top: 2rem; padding: 1rem 2rem; background: var(--primary-color); border: none; color: white; border-radius: 5px; cursor: pointer; font-weight: 600;">Watch Now</button>
            </div>
        </div>
    `;
    modal.style.display = 'block';
}

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredMovies = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) || 
        movie.genre.toLowerCase().includes(searchTerm)
    );
    displayMovies(filteredMovies);
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Initial display
displayMovies(movies);
