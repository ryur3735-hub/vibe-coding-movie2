const API_KEY = "f6aadffea702d3b1cb697d1a8e543f24"; // 연습용 노출
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const movieGridEl = document.getElementById("movieGrid");
const statusEl = document.getElementById("status");

async function fetchNowPlaying() {
  try {
    showStatus("현재 상영 중인 영화를 불러오는 중입니다…", true);

    const res = await fetch(API_URL);
    if (!res.ok) {
      throw new Error("API 요청 실패: " + res.status);
    }

    const data = await res.json();
    const movies = data.results || [];

    if (!movies.length) {
      showStatus("현재 상영 중인 영화 정보를 찾을 수 없습니다.", false);
      return;
    }

    renderMovies(movies);
    hideStatus();
  } catch (error) {
    console.error(error);
    showStatus(
      "영화 정보를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      false
    );
  }
}

function renderMovies(movies) {
  movieGridEl.innerHTML = "";

  movies.forEach((movie) => {
    const {
      title,
      original_title,
      poster_path,
      vote_average,
      release_date,
    } = movie;

    const card = document.createElement("article");
    card.className = "movie-card";

    const imgSrc = poster_path
      ? `${IMAGE_BASE_URL}${poster_path}`
      : "https://via.placeholder.com/500x750?text=No+Image";

    card.innerHTML = `
      <div class="movie-poster-wrapper">
        <img class="movie-poster" src="${imgSrc}" alt="${escapeHtml(
      title || original_title || "Movie Poster"
    )} 포스터" />
      </div>
      <div class="movie-info">
        <h2 class="movie-title" title="${escapeHtml(
          title || original_title || ""
        )}">
          ${escapeHtml(title || original_title || "제목 미상")}
        </h2>
        <div class="movie-meta">
          <div class="movie-rating">
            <span>★</span>
            <span>${vote_average ? vote_average.toFixed(1) : "-"}</span>
          </div>
          <div>${release_date ? release_date.slice(0, 10) : ""}</div>
        </div>
      </div>
    `;

    movieGridEl.appendChild(card);
  });
}

function showStatus(message, loading = false) {
  statusEl.textContent = "";
  statusEl.classList.add("visible");

  if (loading) {
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    statusEl.appendChild(spinner);
  }

  const text = document.createTextNode(message);
  statusEl.appendChild(text);
}

function hideStatus() {
  statusEl.classList.remove("visible");
}

// 간단한 XSS 방지용 escape
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 페이지 진입 시 자동 호출
fetchNowPlaying();