let allMovies = [];
const moviesContainer = document.getElementById("movies-container");

async function getMoviesData() {
  const response = await fetch("http://localhost:3000/movies");
  allMovies = await response.json();
  displayMovies(allMovies);
}
async function handleCart(movie) {
//   check login
  const loggedInUser=JSON.parse(localStorage.getItem("loggedInUser"));
  if(!loggedInUser){
    alert("Please login first to add movies to cart");
    window.location.href='./Authentication/login.html'
    return;
  }
  try {
    await fetch("http://localhost:3000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });
    alert("Movie added to cart");
  } catch (error) {
    console.log(error);
  }
}

function displayMovies(movies = allMovies) {
  if (!moviesContainer) {
    console.log("Movies container is missing");
  }

  if (!movies || movies.length == 0) {
    moviesContainer.innerHTML = `<p>No movies available</p>`;
    return;
  }
  moviesContainer.innerHTML = "";

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
         <div class="movie-poster">
           <img src=${movie.poster} alt=${movie.title} class=" movie-poster-img">
          </div>
           <div class='movie-info'>
              <div class='movie-title'>${movie.title}</div>
                <div class='movie-year'>${movie.year}</div>
                  <div class='movie-genre'>${movie.Category}</div>
                   <div class='movie-rating'>${movie.rating} ⭐</div>
                   <div class='movie-buttons'>
                    <button class='btn btn-cart'>Cart🛒</button>
                    <button class='btn btn-favourite'>Favourite❤️</button>
                   </div>
           </div>
        `;
    let cartBtn = card.querySelector(".btn-cart");
    cartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      handleCart(movie);
    });
    moviesContainer.appendChild(card);
  });
}

// Auth check

const loggedInUser=JSON.parse(localStorage.getItem('loggedInUser'));
const authSection=document.getElementById("auth-section");
if(loggedInUser){
    authSection.innerHTML=`
    <span class="user-name">Welcome ${loggedInUser.name}</span>
    <button class='nav-btn btn-logout' onclick='logout()'>Logout</button>
    `
}
function logout(){
    localStorage.removeItem('loggedInUser');
    location.reload()
}


const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", () => {
  const serachValue = searchInput.value;
  const filterMovies = allMovies.filter((movie) =>
    movie.title.toLowerCase().includes(serachValue.toLowerCase()),
  );
  displayMovies(filterMovies);
});

getMoviesData();
