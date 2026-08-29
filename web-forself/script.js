// Form

const searchForm = document.querySelector(".search form");
const searchInput = document.querySelector(".search input");

if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault(); // ទប់ស្កាត់ការ Refresh ទំព័រ

    const keyword = searchInput.value.trim();

    if (keyword === "") {
      alert("Please enter a story name!");
      return;
    }

    window.location.href = "./All Book.html?search=" + encodeURIComponent(keyword);
  });
}

const params = new URLSearchParams(window.location.search);
const keyword = params.get("search");

const cards = document.querySelectorAll(".card");

if (keyword && cards.length > 0) {
  if (searchInput) {
    searchInput.value = keyword;
  }

  cards.forEach(function (card) {
    const titleElement = card.querySelector(".title h3");
    const titleText = titleElement ? titleElement.textContent : "";

    if (titleText.toLowerCase().includes(keyword.toLowerCase())) {
      card.style.display = "block";
    } else {
      card.style.display = "none";  
    }
  });
}

// new
document.addEventListener('DOMContentLoaded', () => {
    const modalOverlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('closeBtn');
    const subscribeNav = document.getElementById('subscribeNav');

    // បង្ហាញ Modal លុះត្រាតែចុចលើ Nav "Subscribe"
    subscribeNav.addEventListener('click', (event) => {
        event.preventDefault(); // ការពារកុំឱ្យទំព័រ Web Refresh
        modalOverlay.style.display = 'flex';
    });

    // បិទ Modal ពេលចុចលើប៊ូតុង X
    closeBtn.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    // បិទ Modal ពេលចុចលើផ្ទៃប្រផេះខាងក្រៅ
    window.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });
});