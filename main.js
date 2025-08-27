import { pokemons } from "./pokemons.js";
const mainCard = document.getElementById('mainCard')
const input = document.querySelector("input");
const btn = document.querySelector("button");

console.log(pokemons);

function renderList(item){
mainCard.innerHTML = "";
 item.forEach(product => {
  const div = document.createElement('div')
   div.classList.add('card')
   div.innerHTML = `
   <div class="card bg-base-100 w-96 shadow-xl shadow-orange-500 bg-yellow-300 items-end p-6 grid-cols-3">
   <span class="bg-error flex w-max justify-end p-1 rounded-md shadow-md ">${product.num}</span>
  <figure>
    <img
      src="${product.img}"
  </figure>
  <div class="card-body">
    <h2 class="card-title">${product.name}</h2>
    <p>${product.type}</p>
      <div class="card-body">
        </div>
     <p class="text-primary font-bold"> Candy count${product.candy_count}</p>
      <p class="text-accent">Weight ${product.weight}</p>
      <p class="text-fuchsia-500 font-bold">Weaknesses ${product.weaknesses}</p>
  </div>
</div>

   `
   mainCard.append(div)
 });
}
renderList(pokemons);

btn.addEventListener("click", () => {
  const val = input.value.toLowerCase().trim();
  const filtered = pokemons.filter(poke => poke.name.toLowerCase().includes(val));
  renderList(filtered);
});

input.addEventListener("input", () => {
  const val = input.value.toLowerCase().trim();
  const filtered = pokemons.filter(poke => poke.name.toLowerCase().includes(val));
  renderList(filtered);
});