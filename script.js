// https://api.jikan.moe/v4/anime
const cart = [];
const inputElement = document.querySelector("input");
async function getData() {
  const response = await fetch("https://api.jikan.moe/v4/anime");
  const data = await response.json();
  const filter = data;
  console.log(data);

  let html = " ";
  data.data.forEach((element) => {
    html += ` <div class="anime">
          <img src="${element.images.jpg.image_url}" />
          <p>${element.title}</p>
          <button data-anime-name="${element.title}">Favarite</button>
        </div>`;
  });
  document.querySelector(".animes").innerHTML = html;

  document.querySelector(".search").addEventListener("click", () => {
    const animeName = inputElement.value.toLowerCase();
    const anime = filter.data.filter((e) =>
      e.title.toLowerCase().includes(animeName),
    );
    if (!anime) {
      return;
    }
    console.log(anime);
    let html = ``;
    anime.forEach((element) => {
      html += `<div class="anime">
          <img src="${element.images.jpg.image_url}" />
          <p>${element.title}</p>
          <button data-anime-name="${element.title}">Favarite</button>
        </div>`;
    });
    document.querySelector(".animes").innerHTML = html;
  });
  document.querySelectorAll(".add").forEach((button) => {
    button.addEventListener("click", () => {
      const animeName = button.dataset.animename;
      const anime = data.data.find((e) => e.title === animeName);
      if (!anime) {
        return;
      }
      cart.push(anime);
      cansole.log(cart);
    });
  });

  let htmlc = "";
  function renderCard() {
    cart.forEach((element) => {
      htmlc += `<div class="anime">
          <img src="${element.images.jpg.image_url}" />
          <p>${element.title}</p>
          <button data-anime-name="${element.title}">Favarite</button>
        </div>`;
    });
  }
  document.querySelector(".fv").addEventListener("click", () => {
    renderCard();
    document.querySelector("body").innerHTML = htmlc;
  });
}
getData();
