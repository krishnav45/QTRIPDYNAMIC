
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const urlParams = new URLSearchParams(search);
  const cityId = urlParams.get('city');
  console.log(cityId);
  return cityId;
  
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
    try {
      let res = await fetch(`${config.backendEndpoint}/adventures?city=${city}`);
      if (!res.ok) {
        throw new Error('Failed to fetch Adventure cities');
      }
      let adventureData = await res.json();
      console.log('Adventures Data:', adventureData);
      return adventureData;
    } catch (error) {
      /*console.error('Error fetching cities:', error); //to show error on console*/
      return null; 
    }
  }



//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  adventures.forEach(adventure => {
    const { id, category, image, name, costPerHead, duration /* and other adventure properties */ } = adventure;

  const dataDiv = document.getElementById("data");
  const innerDiv = document.createElement("div");
  innerDiv.classList.add('col-6', 'col-lg-3', 'mb-4');

  const anchor = document.createElement("a");
  anchor.href = `detail/?adventure=${id}`;
  anchor.id = id;

  const innerDiv1 = document.createElement("div");
  innerDiv1.classList.add("activity-card");

  const imageElement = document.createElement("img");
  imageElement.src = image;
  imageElement.alt = name;
  imageElement.classList.add("activity-card-img");

  const innerDiv3 = document.createElement("div");
  innerDiv3.classList.add('adventure-card-text','text-md-center','w-100', 'mt-3');

  const innerDiv4 = document.createElement("div");
  innerDiv4.classList.add('d-block', 'd-md-flex', 'justify-content-between', 'flex-wrap', 'pl-3', 'pr-3');

  const heading = document.createElement("h5");
  heading.textContent = name;

  // Creating p
  const para = document.createElement("p");
  para.textContent = `₹ ${costPerHead}`;
  
  const innerDiv5 = document.createElement("div");
  innerDiv5.classList.add('d-block', 'd-md-flex', 'justify-content-between', 'flex-wrap', 'pl-3', 'pr-3');


  const heading2 = document.createElement("h5");
  heading2.textContent = "Duration";

  // Creating p
  const para2 = document.createElement("p");
  para2.textContent = `${duration} Hours`;


  const textDiv = document.createElement("div");
  textDiv.classList.add("category-banner");

  const categoryPara = document.createElement("p");
  categoryPara.textContent = `${category}`




  textDiv.appendChild(categoryPara);
  innerDiv1.appendChild(textDiv);
  innerDiv5.appendChild(heading2);
  innerDiv5.appendChild(para2);
  innerDiv4.appendChild(heading);
  innerDiv4.appendChild(para);
  innerDiv3.appendChild(innerDiv4);
  innerDiv3.appendChild(innerDiv5);
  innerDiv1.appendChild(imageElement);
  innerDiv1.appendChild(innerDiv3);
  anchor.appendChild(innerDiv1);
  innerDiv.appendChild(anchor);
  dataDiv.appendChild(innerDiv);


  // 

  
;






  // innerDiv3.appendChild(heading);
  // innerDiv3.appendChild(para);

  // dataDiv.appendChild(innerDiv);
  // innerDiv.appendChild(anchor);
  // anchor.appendChild(innerDiv1);
  // innerDiv1.appendChild(innerDiv2);
  // innerDiv2.appendChild(imageElement);
  // innerDiv1.appendChild(innerDiv3);
});
}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
return list.filter(adventure => {
  return adventure.duration >= low && adventure.duration <= high;
});
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  return list.filter(adventure => {
    // Check if the adventure's category is included in the category list
    return categoryList.includes(adventure.category);
});
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods
  let filteredList = [];

  if (filters["duration"] && filters["category"].length >0) {
    let choice = filters["duration"].split("-");
    filteredList = filterByDuration(
      list, parseInt(choice[0]),
      parseInt(choice[1])
    );
    filteredList = filterByCategory(filteredList, filters["category"]);
  }
  else if (filters["duration"]) {
    let choice = filters["duration"].split("-");
    filteredList = filterByDuration(
      list, parseInt(choice[0]),
      parseInt(choice[1])
    );
  }

  // Filter by category if category filter is present
else if(filters["category"].length > 0) {
      filteredList = filterByCategory(list, filters["category"]);
  }
  else {
    filteredList = list;
  }
   return filteredList;

}

//  // Filter by duration if duration filter is present
//   if (filters["duration"]) {
//     const [low, high] = filters["duration"].split("-").map(Number);
//     filteredList = filterByDuration(filteredList, low, high);
//   }

 
// }
 
//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage

    // Convert filters object to a JSON string
    const filtersString = JSON.stringify(filters);

    // Store the filters as a string in localStorage
    localStorage.setItem('filters', filtersString);
  
    return true; // Indicate successful saving
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object

return JSON.parse(localStorage.getItem("filters"));
}
// // Update the DOM for the duration filter with the duration value from the global variable filters
// function updateDurationFilterDOM() {
//   const durationSelectElement = document.getElementById("duration-select");
//   if (filters["duration"]) {
//     durationSelectElement.value = filters["duration"];
//   } else {
//     durationSelectElement.selectedIndex = 0; // Set to default option if no duration filter is set
//   }
// }

// // Invoke saveFiltersToLocalStorage() whenever there is a change in the filters
// function selectCategory() {
//   // your existing code
//   saveFiltersToLocalStorage(filters); // Save filters to local storage
// }

// function clearCategory() {
//   // your existing code
//   saveFiltersToLocalStorage(filters); // Save filters to local storage
// }

// function selectDuration(event) {
//   // your existing code
//   saveFiltersToLocalStorage(filters); // Save filters to local storage
// }

// function clearDuration() {
//   // your existing code
//   saveFiltersToLocalStorage(filters); // Save filters to local storage
// }

// // Update the DOM for the duration filter when the page is loaded
// document.addEventListener("DOMContentLoaded", function() {
//   const filters = getFiltersFromLocalStorage(); // Retrieve filters from local storage
//   if (filters) {
//     updateDurationFilterDOM(); // Update the duration filter DOM
//   }
// });

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  
  document.getElementById("duration-select").value = filters.duration;

  filters["category"].forEach
  ((key) => {
    let ele = document.createElement("div");
    ele.className = "category-filter";
    ele.innerHTML = `<div>${key}</div>`;

    document.getElementById("category-list").appendChild(ele);
  });
}
//   const categoryListElement = document.getElementById("category-list");
//   categoryListElement.innerHTML = ""; // Clear existing pills

//   filters["category"].forEach(category => {
//       const pill = document.createElement("div");
//       pill.classList.add("category-filter");

//       const categoryName = document.createElement("span");
//       categoryName.textContent = category;
//       pill.appendChild(categoryName);

//       const removeIcon = document.createElement("span");
//       removeIcon.textContent = "x";
//       removeIcon.classList.add("remove-icon");
//       removeIcon.addEventListener("click", () => {
//           removeCategoryFilter(category);
//       });
//       pill.appendChild(removeIcon);

//       categoryListElement.appendChild(pill);
//   });
// }

// // Function to remove a category filter pill
// function removeCategoryFilter(category) {
//   // Remove the category from filters
//   filters["category"] = filters["category"].filter(item => item !== category);

//   // Regenerate filter pills and update DOM
//   generateFilterPillsAndUpdateDOM(filters);

//   // Apply filters and update DOM accordingly
//   let filteredAdventures = filterFunction(adventures, filters);
//   addAdventureToDOM(filteredAdventures);
// }


export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
