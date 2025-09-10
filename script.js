$(document).ready(function() {
    // TMDb API Configuration
    const API_KEY = 'bdd10d2b8f52bc0a5320d5c9d88bd1ff';
    const BASE_URL = 'https://api.themoviedb.org/3';
    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
    const ORIGINAL_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

    // DOM Elements
    const moviesContainer = $('#moviesContainer');
    const searchInput = $('#searchInput');
    const searchForm = $('#searchForm');
    const scrollToTopBtn = $('#scrollToTopBtn');
    const slickMovieSlider = $('#slickMovieSlider');

    function getPopularMovies() {
        $.ajax({
            url: `${BASE_URL}/movie/popular`,
            data: {
                api_key: API_KEY,
                page: 1
            },
            method: 'GET',
            success: function(response) {
                displayMovies(response.results);
                updateSlickSlider(response.results.slice(0, 7)); 
            },
            error: function(error) {
                console.error('Error fetching popular movies:', error);
                moviesContainer.html('<p class="text-center text-danger">Failed . Please try again later.</p>');
            }
        });
    }

    function searchMovies(query) {
        $.ajax({
            url: `${BASE_URL}/search/movie`,
            data: {
                api_key: API_KEY,
                query: query,
                page: 1
            },
            method: 'GET',
            success: function(response) {
                if (response.results.length === 0) {
                    moviesContainer.html('<p class="text-center">No movies found matching your search.</p>');
                } else {
                    displayMovies(response.results);
                    
                    $('html, body').animate({
                        scrollTop: $('#moviesContainer').offset().top - $('.navbar').outerHeight()
                    }, 800);
                }
            },
            error: function(error) {
                console.error('Error searching movies:', error);
                moviesContainer.html('<p class="text-center text-danger">An error occurred while searching. Please try again.</p>');
            }
        });
    }

    function displayMovies(movies) {
        moviesContainer.empty();
        movies.forEach(movie => {
            const posterPath = movie.poster_path ? IMAGE_BASE_URL + movie.poster_path : 'https://via.placeholder.com/500x750?text=No+Image';
            const releaseDate = movie.release_date ? new Date(movie.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Date not available';
            const overview = movie.overview ? movie.overview.substring(0, 150) + '...' : 'No description available.';

            const movieCard = `
                <div class="col">
                    <div class="movie-card">
                        <img src="${posterPath}" class="card-img-top" alt="${movie.title}">
                        <div class="card-body">
                            <div>
                                <h5 class="card-title">${movie.title}</h5>
                                <p class="release-date">Release Date: ${releaseDate}</p>
                            </div>
                            <p class="card-text">${overview}</p>
                        </div>
                    </div>
                </div>
            `;
            moviesContainer.append(movieCard);
        });
    }

    function updateSlickSlider(movies) {
        
        if (slickMovieSlider.hasClass('slick-initialized')) {
            slickMovieSlider.slick('unslick');
        }

        slickMovieSlider.empty();

        movies.forEach(movie => {
            const backdropPath = movie.backdrop_path ? ORIGINAL_IMAGE_BASE_URL + movie.backdrop_path : 'https://via.placeholder.com/1280x720?text=No+Image';
            const sliderItem = `
                <div>
                    <img src="${backdropPath}" alt="${movie.title}">
                </div>
            `;
            slickMovieSlider.append(sliderItem);
        });

        
        slickMovieSlider.slick({
            dots: true,
            infinite: true,
            speed: 500,
            fade: true,
            cssEase: 'linear',
            autoplay: true,
            autoplaySpeed: 5000,
            arrows: true,
            
        });
    }

    
    searchForm.on('submit', function(e) {
        e.preventDefault();
        const query = searchInput.val().trim();
        if (query) {
            searchMovies(query);
        } else {
            alert('Please enter a movie title to search.');
            getPopularMovies();
        }
    });

    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            scrollToTopBtn.fadeIn();
        } else {
            scrollToTopBtn.fadeOut();
        }
    });

    scrollToTopBtn.on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });

    
    getPopularMovies();
});