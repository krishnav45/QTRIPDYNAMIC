import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const urlParams = new URLSearchParams(search);
  const adventureId = urlParams.get('adventure');
  console.log(adventureId);
  return adventureId;


  // Place holder for functionality to work in the Stubs
  return null;
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try {
    let res = await fetch(`${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`);
    if (!res.ok) {
      throw new Error('Failed to fetch Adventure cities');
    }
    let adventureDetailsData = await res.json();
    console.log('Adventures Detail Data:', adventureDetailsData);

    return adventureDetailsData;
  } catch (error) {

  // Place holder for functionality to work in the Stubs
  return null;
}
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
    const { id, subtitle, name, images, content /* and other adventure details properties */ } = adventure;

    const heading = document.getElementById("adventure-name");
    heading.textContent = name;
  
    const title = document.getElementById("adventure-subtitle");
    title.textContent = subtitle;
  
    const imageContainer = document.getElementById("photo-gallery");

  // Clear any existing images inside the container
  imageContainer.innerHTML = '';

  // Loop through each image URL in the array
  images.forEach(imageUrl => {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = name;
    image.classList.add("activity-card-image");

    // Append each image to the container
    imageContainer.appendChild(image);
  });
   
  const context = document.getElementById("adventure-content");
  context.textContent = content;

}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  const carouselContainer = document.getElementById("photo-gallery");
  carouselContainer.innerHTML = '';

  const carousel = document.createElement("div");
  carousel.classList.add("carousel", "slide");
  carousel.setAttribute("id", "carouselExampleControls");
  carousel.setAttribute("data-bs-ride", "carousel");

  const carouselInner = document.createElement("div");
  carouselInner.classList.add("carousel-inner");

  const indicators = document.createElement("div");
  indicators.classList.add("carousel-indicators");

  images.forEach((imageUrl, index) => {
    const carouselItem = document.createElement("div");
    carouselItem.classList.add("carousel-item");

    if (index === 0) {
      carouselItem.classList.add("active"); // Set 'active' class to the first item
    }

    const image = document.createElement("img");
    image.src = imageUrl;
    image.alt = "Adventure Image";
    image.classList.add("d-block", "w-100");

    // Set fixed height and width for the images
    image.style.height = "500px"; // Adjust the height as per your requirement
    image.style.width = "100%"; // Ensure full width of carousel item



    carouselItem.appendChild(image);
    carouselInner.appendChild(carouselItem);

    const indicator = document.createElement("button");
    indicator.setAttribute("type", "button");
    indicator.setAttribute("data-bs-target", "#carouselExampleControls");
    indicator.setAttribute("data-bs-slide-to", index.toString());
    if (index === 0) {
      indicator.classList.add("active"); // Set 'active' class to the first indicator
    }
    indicators.appendChild(indicator);
  });

  carousel.appendChild(carouselInner);
  carousel.appendChild(indicators);

  carouselContainer.appendChild(carousel);

  const prevButton = document.createElement("button");
  prevButton.classList.add("carousel-control-prev");
  prevButton.setAttribute("type", "button");
  prevButton.setAttribute("data-bs-target", "#carouselExampleControls");
  prevButton.setAttribute("data-bs-slide", "prev");
  prevButton.innerHTML = `<span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span>`;

  const nextButton = document.createElement("button");
  nextButton.classList.add("carousel-control-next");
  nextButton.setAttribute("type", "button");
  nextButton.setAttribute("data-bs-target", "#carouselExampleControls");
  nextButton.setAttribute("data-bs-slide", "next");
  nextButton.innerHTML = `<span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span>`;

  carousel.appendChild(prevButton);
  carousel.appendChild(nextButton);
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
const available = document.getElementById("reservation-panel-available");
const soldOut = document.getElementById("reservation-panel-sold-out");
const price = document.getElementById("reservation-person-cost");

if (adventure.available) {
  soldOut.style.display = 'none';
  available.style.display = 'block';
  //update cost
  price.textContent = `${adventure.costPerHead}`;
}else {
  available.style.display = 'none';
  soldOut.style.display = 'block';
}

}


//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
   const totalCost = adventure.costPerHead * persons;

    // Update the DOM element to display the total cost
    const totalCostElement = document.getElementById('reservation-cost');
    totalCostElement.textContent = `${totalCost}`;
  
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
const form = document.getElementById('myForm');

// Add an event listener to the form for the 'submit' event
form.addEventListener('submit', function(event) {
  // Prevent the default form submission behavior
  event.preventDefault();

  // Capture form data
  const formData = new FormData(form);
  const name = formData.get('name');
  const date = formData.get('date');
  const persons = formData.get('person');
  const adventureId = adventure.id; // Adjust this according to your form

  // Construct the request body
  const requestBody = {
    name: name,
    date: date,
    person: persons,
    adventure: adventureId
  };

  // Make a POST API call using Fetch API
  fetch(`${config.backendEndpoint}/reservations/new`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  })
  .then(response => {
    if (response.ok) {
      // Reservation successful
      alert('Success!');
      // Optionally, you can handle further actions here upon successful reservation
    } else {
      // Reservation failed
      throw new Error('Failed to make reservation');
    }
  })
  .catch(error => {
    // Show an alert with the error message
    alert(error.message);
  });
});
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  const isReserved = adventure.reserved;

  // Get a reference to the banner element
  const banner = document.getElementById('reserved-banner');

  // Check if the adventure is reserved
  if (isReserved) {
    // If reserved, show the banner
    banner.style.display = 'block';
  } else {
    // If not reserved, hide the banner
    banner.style.display = 'none';
  }

}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
