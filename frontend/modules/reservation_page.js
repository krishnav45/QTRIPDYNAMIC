import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  try {
    let res = await fetch(`${config.backendEndpoint}/reservations/`);
    if (!res.ok) {
      throw new Error('Failed to fetch Reservations Data');
    }
    let reservationDetailsData = await res.json();
    console.log('Reservation Detail Data:', reservationDetailsData);
    return reservationDetailsData;
  } catch (error) {

  // Place holder for functionality to work in the Stubs
  return null;
}
}

function addReservationToTable(reservations) {

  if (reservations.length > 0) {
    document.getElementById("no-reservation-banner").style.display = "none";
    document.getElementById("reservation-table-parent").style.display = "block";
    } else {
    document.getElementById("no-reservation-banner").style.display = "block";
    document.getElementById("reservation-table-parent").style.display = "none";
    }
    
  reservations.forEach(key => {
  let ele = document.createElement("tr");
  const formattedDate = new Date(key.date).toLocaleDateString("en-IN", {
          day: 'numeric',
          year: 'numeric',
          month: 'numeric',
        });
        console.log(formattedDate);
    
        // Format reservation time
        const reservationTime = new Date(key.time);
        const options = {
          day: 'numeric',
          year: 'numeric',
          month: 'long',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hour12: true
        };
        let formattedTime = reservationTime.getDate() + " " +
                    reservationTime.toLocaleString('en-IN', { month: 'long' }) + " " +
                    reservationTime.getFullYear() + ", " +
                    reservationTime.toLocaleString('en-IN', { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true }).replace('at', ',');
        
  ele.innerHTML = `
  <th scope="row">${key.id}</th>
        <td>${key.name}</td>
        <td>${key.adventureName}</td>
        <td>${key.person}</td>
        <td>${formattedDate}</td>
        <td>${key.price}</td>
        <td>${formattedTime}</td>
        <td>
          <div class="reservation-visit-button" id = ${key.id}>
            <a href="../detail/?adventure=${key.adventure}">Visit Adventure</a>
          </div>
        </td>
      `;
  
  document.getElementById("reservation-table").appendChild(ele);
  });
  
  }

export { fetchReservations, addReservationToTable };
