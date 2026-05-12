const cars = [
  {
    id: 7,
    brand: "BMW",
    model: "Audi QS",
    year: 2022,
    color: "White",
    price: "2300$",
    fuel: "Petrol",
    transmission: "Automatic",
     picture: "download.jpg"
  },

  {
    id: 8,
    brand: "BMW",
    model: "BMW M3 Sedan",
    year: 2024,
    color: "Silver",
    price: "3600$",
    fuel: "Petrol",
    transmission: "Manual",
     picture: "images.jpg"
  },

  {
    id: 9,
    brand: "Mercedes",
    model: "Mercedes benz 3",
    year: 2023,
    color: "Yellow",
    price: "3900$",
    fuel: "Petrol",
    transmission: "Automatic",
     picture: "download.jpg"
  },

  {
    id: 10,
    brand: "Ferrari",
    model: "Ferrari 488 GTB",
    year: 2024,
    color: "Black",
    price: "4000$",
    fuel: "Hybrid",
    transmission: "Automatic",
    picture: "images.jpg"
  }
];

const models = document.querySelector(".models")
const brands = [...new Set(cars.map(car => car.brand))];


console.log(brands);
brands.forEach(items => {
    models.innerHTML += `<a href="#"> ${items} </a>`
});

const card = document.querySelector(".section")
cars.forEach(features => {
    card.innerHTML += `<div class= "card"> <img  src="${features.picture}" class="images" alt="">
    <div class="info">
        <div class="name">
        <h3> ${features.model} </h3>
        <p class="year-brand"> ${features.year} | ${features.brand} </p>
        
        </div>
        <div class="price">
        <h3> ${features.price} </h3>

        </div>
    </div>
    <div class="btn">
        <button>View Details</button>
    </div> 
    </div>`
});