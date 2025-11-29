import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();

  //Updates the DOM with the cities
  if (cities) {
    cities.forEach((key) => {
      addCityToDOM(key.id, key.city, key.description, key.image);
    });
  }
  console.log(`API endpoint for fetching Cities data: ${config.backendEndpoint}/cities`);
  console.log('Cities data:', cities);

}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  try {
  let res = await fetch(`${config.backendEndpoint}/cities`);
  if (!res.ok) {
    throw new Error('Failed to fetch cities');
  }
  let cityData = await res.json();
  console.log(cityData);
  return cityData;
} catch (error) {
  /*console.error('Error fetching cities:', error); //to show error on console*/
  return null; 
}

}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const dataDiv = document.getElementById("data");
  const innerDiv = document.createElement("div");
  innerDiv.classList.add('col-12','col-6','col-lg-3', 'mb-4');
//anchor tag
const anchor = document.createElement("a");
anchor.href = `pages/adventures/?city=${id}`;
anchor.id = id;
//create Div
const innerDiv1 = document.createElement("div");
innerDiv1.classList.add("tile");
//Create div 2
const innerDiv2 = document.createElement("div");
innerDiv2.classList.add('tile-text','text-center');
//creating h5
const heading = document.createElement("h5");
heading.textContent = `${city}`;
//creating p
const para = document.createElement("p");
para.textContent = `${description}`;
//append h5 and p to innerdiv2
innerDiv2.appendChild(heading);
innerDiv2.appendChild(para);

const imageElement = document.createElement("img");
imageElement.src = `${image}`; 
imageElement.alt = `${city}`;
imageElement.classList.add("img-responsive");


dataDiv.appendChild(innerDiv);
innerDiv.appendChild(anchor);
anchor.appendChild(innerDiv1);
innerDiv1.appendChild(innerDiv2);
innerDiv1.appendChild(imageElement);


}

export { init, fetchCities, addCityToDOM };
