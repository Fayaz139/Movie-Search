
    const apiKey = "33583da4"; // 🔑 Replace with your OMDb API key

    async function login() {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const errorMsg = document.getElementById("errorMsg");

      try {
        // Load users.json
        const res = await fetch("users.json");
        const users = await res.json();

        // Check if user exists
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          document.getElementById("loginPage").style.display = "none";
          document.getElementById("moviePage").style.display = "block";
        } else {
          errorMsg.textContent = "Invalid email or password";
        }
      } catch (err) {
        console.error("Error loading users.json:", err);
      }
    }

    async function searchMovies() {
      const searchTerm = document.getElementById("searchInput").value.trim();
      const apiUrl = `https://www.omdbapi.com/?apikey=${apiKey}&s=${searchTerm}`;

      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        const movieList = document.getElementById("movieList");
        movieList.innerHTML = "";

        if (data.Response === "True") {
          data.Search.forEach(movie => {
            const li = document.createElement("li");
            li.classList.add("movie-card");

            li.innerHTML = `
              <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image'}" alt="${movie.Title}">
              <h3 style="color:red;">${movie.Title}</h3>
              <p><i>Year: ${movie.Year} </i></p>
            `;
            movieList.appendChild(li);
          });
        } else {
          movieList.innerHTML = `<li>No movies found for "${searchTerm}"</li>`;
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    }