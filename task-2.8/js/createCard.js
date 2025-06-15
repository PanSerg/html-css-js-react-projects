export function createCard(item) {
  const card = document.createElement("div");
  card.classList.add("fox-card");
  card.innerHTML = `
              <div class="img-wrapper">
             <img src="${item.image}" alt="${item.title}" />
             <button type="button" class="fox-card-btn" data-id="${item.id}">
               <div class="btn-content">
             <p class="btn-plus">+</p>
            <p class="btn-text">Add</p>
           </div>
           </button>
          </div>
          <div class="card-data">
         <p class="fox-card-text">${item.title}</p>
          <p class="card-prise">$${item.price.toFixed(2)}</p>
          <img src="${item.ratingImage}" alt="level of star" />
         <p class="card-type">${item.type}</p>
         </div>`;
  return card;
}
