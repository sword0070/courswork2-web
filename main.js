/* Collects data from the form for proper use then alerts the user if booking was a success*/
const form = document.getElementById("bookingform");

function isTomorrow(dateString) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const bookingDate = new Date(dateString);
  
  // Compare year, month, and day
  return bookingDate.getFullYear() === tomorrow.getFullYear() &&
         bookingDate.getMonth() === tomorrow.getMonth() &&
         bookingDate.getDate() === tomorrow.getDate();
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const date = form.querySelector('input[type="date"]').value;
    const service = form.querySelector('select').value;

    const booking = {
      name: name,
      date: date,
      service: service,
      timestamp: new Date().toISOString()
    };
    
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

    bookings.push(booking);

    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert(
      "Booking confirmed and saved!\n\n" +
      "Name: " + name + "\n" +
      "Date: " + date + "\n" +
      "Service: " + service
    );
    
    /* Check if appointment is tomorrow */
    if (isTomorrow(date)) {
      alert(
        "Reminder!\n\n" +
        "You have an appointment TOMORROW:\n" +
        service + " on " + date
      );
    }

    form.reset();
  });
}

function getAllBookings() {
  return JSON.parse(localStorage.getItem('bookings')) || [];
}

function clearAllBookings() {
  localStorage.removeItem('bookings');
}

const historyList = document.getElementById("historylist");
const clearBtn = document.getElementById("clearhistory");

if (historyList) {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  historyList.innerHTML = "";

  if (bookings.length === 0) {
    historyList.innerHTML = "<p>No bookings found.</p>";
  } else {
    bookings.forEach(function (booking, index) {
      const item = document.createElement("div");

      item.innerHTML = `
        <p><strong>Client:</strong> ${booking.name}</p>
        <p><strong>Date:</strong> ${booking.date}</p>
        <p><strong>Service:</strong> ${booking.service}</p>
        <hr>
      `;

      historyList.appendChild(item);
    });
  }
}

if (clearBtn) {
  clearBtn.addEventListener("click", function () {
    localStorage.removeItem("bookings");
    location.reload();
  });
}

window.addEventListener('load', function() {
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  
  bookings.forEach(function(booking) {
    if (isTomorrow(booking.date)) {
      alert(
        "Reminder!\n\n" +
        "You have an appointment tommorrow:\n" +
        booking.service + " on " + booking.date
      );
    }
  });
});


/*This is staff schedule and shows which person works when (scheduling) */

const staffSelect = document.getElementById("staffSelect");
const scheduleOutput = document.getElementById("scheduleOutput");

if (staffSelect) {
  staffSelect.addEventListener("change", function () {
    let scheduleText = "";

    switch (this.value) {
      case "alex":
        scheduleText = "Alex works Sunday to Friday, 9:00 AM – 5:00 PM.";
        break;
      case "sam":
        scheduleText = "Sam works Monday to Saturday, 10:00 AM – 6:00 PM.";
        break;
      case "jordan":
        scheduleText = "Jordan works Thursday to Sunday, 11:00 AM – 7:00 PM.";
        break;
      case "seif":
        scheduleText = "Seif is not available for appointments this week.";
        break;
      case "dorthy":
        scheduleText = "Dorthy works Friday to Sunday, 10:30 AM – 8:00 PM.";
        break;
      case "max":
        scheduleText = "Max works Saturday to Sunday, 11:30 AM – 8:00 PM.";
        break;
      default:
        scheduleText = "";
    }

    scheduleOutput.textContent = scheduleText;
  });
}

// For Appointments page, this showcases upcoming appointments
const appointmentsList = document.getElementById("appointmentsList");

if (appointmentsList) {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  appointmentsList.innerHTML = "";

  const upcoming = bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    return bookingDate >= today;
  });

  if (upcoming.length === 0) {
    appointmentsList.innerHTML = "<p>No upcoming appointments.</p>";
  } else {
    upcoming.forEach(booking => {
      const item = document.createElement("div");
      item.innerHTML = `
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Date:</strong> ${booking.date}</p>
        <p><strong>Service:</strong> ${booking.service}</p>
        <hr>
      `;
      appointmentsList.appendChild(item);
    });
  }
}

