window.onload = function() {
  const mood = localStorage.getItem("userMood") || "neutral";
function openSidebar() {
  document.getElementById("sidebar").style.width = "250px";
}

function closeSidebar() {
  document.getElementById("sidebar").style.width = "0";
}
function toggleDropdown() {
  const menu = document.getElementById('dropdownMenu');
  menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
}

// Function to show popup (big banner)
function showPopup(message) {
  const popup = document.getElementById("emotion-popup");
  popup.innerText = message;
  popup.style.display = "block";
  setTimeout(() => { popup.style.display = "none"; }, 5000); // stays for 5s
}


// Close dropdown if clicked outside
window.onclick = function(event) {
  if (!event.target.matches('.btn')) {
    const menu = document.getElementById('dropdownMenu');
    if (menu.style.display === 'block') menu.style.display = 'none';
  }
}
// Set mood
function setMood(mood) {
  localStorage.setItem("userMood", mood);
  closeSidebar();
  window.location.href = "dashboard.html"; // reload to dashboard
}





  // Hero
  document.getElementById("hero-title").innerText = 
    `You are feeling ${mood.charAt(0).toUpperCase() + mood.slice(1)}!`;

  // Recommendations
  document.getElementById("recommendations").innerHTML = getRecommendations(mood);
};


window.onload = function() {
  const mood = localStorage.getItem("userMood") || "neutral";

  // Update Hero Section (if exists)
  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    heroTitle.innerText = `You are feeling ${mood.charAt(0).toUpperCase() + mood.slice(1)}!`;
  }

  // Inject Recommendations
  document.getElementById("recommendations").innerHTML = getRecommendations(mood);
};

// --- Dynamic Recommendations ---
function getRecommendations(mood) {
  return `
    <div class="card">
      <h3>YouTube</h3>
      <p>Videos based on your ${mood} mood 🎥</p>
      <a href="https://www.youtube.com/results?search_query=${mood}" target="_blank">
        <button style="background-color: red;">View It</button>
      </a>
    </div>
    <div class="card">
      <h3>Spotify</h3>
      <p>Music playlists for ${mood} 🎶</p>
      <a href="https://open.spotify.com/search/${mood}" target="_blank">
        <button style="background-color: green;">Hear It</button>
      </a>
    </div>
    <div class="card">
      <h3>E-Books</h3>
      <p>Readings for your ${mood} mood 📚</p>
      <a href="https://www.google.com/search?q=${mood}+books" target="_blank">
        <button style="background-color: blue;">View It</button>
      </a>
    </div>
    <div class="card">
      <h3>Podcasts</h3>
      <p>Talks and shows for ${mood} 🎧</p>
      <a href="https://www.youtube.com/results?search_query=${mood}+podcast" target="_blank">
        <button style="background-color: orange;">Listen</button>
      </a>
    </div>
  `;
}

// Reset
function resetDashboard() {
  localStorage.clear();
  window.location.href = "index.html";
}
