const url = "data.json";

fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error("Veri Cekilmedi");
    return response.json();
  })

  .then((data) => {
    const cards = document.getElementById("cards");
    cards.innerHTML = "";

    data.forEach((item) => {
      const cardHTML = `
            <div class="card">
                <div class="card-header">
                    <img src="${item.icon}" alt="${item.category} icon">
                    <span>${item.category}</span>
                </div>
                <p class="card-score"><strong>${item.score}</strong> / 100</p>
            </div>
            `;
      cards.insertAdjacentHTML("beforeend", cardHTML);
    });
  })
  .catch((error) => console.error("Hata: ", error));
