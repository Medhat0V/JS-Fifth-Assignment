// Menu Toggle Functionality
var menuToggle = document.querySelector(".menu-toggle");
var menu = document.querySelector(".menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", function (e) {
    e.preventDefault();
    menu.classList.toggle("active");
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    if (!menuToggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("active");
    }
  });

  // Close menu when clicking on a menu item (mobile)
  var menuItems = menu.querySelectorAll("a");
  for (var i = 0; i < menuItems.length; i++) {
    menuItems[i].addEventListener("click", function () {
      menu.classList.remove("active");
    });
  }
} 

// Weather API Integration
var days = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

var monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function search(location) {
  fetch("https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=" + location + "&days=3")
    .then(function (response) {
      if (response.ok && response.status !== 400) {
        return response.json();
      }
    })
    .then(function (data) {
      if (data) {
        displayCurrent(data.location, data.current);
        displayAnother(data.forecast.forecastday);
      }
    });
}

function displayCurrent(location, current) {
  if (current != null) {
    var date = new Date(current.last_updated.replace(" ", "T"));
    var html = `
<div class="today forecast">
  <div class="forecast-header" id="today">
    <div class="day">${days[date.getDay()]}</div>
    <div class="date">${date.getDate()} ${monthNames[date.getMonth()]}</div>
  </div>
  <div class="forecast-content" id="current">
    <div class="location">${location.name}</div>
    <div class="degree">
      <div class="num">${current.temp_c}<sup>o</sup>C</div>
      <div class="forecast-icon">
        <img src="https:${current.condition.icon}" alt="" width="90">
      </div>
    </div>
    <div class="custom">${current.condition.text}</div>
    <span><img src="Images/imgi_3_icon-umberella.png" alt="">20%</span>
    <span><img src="Images/imgi_4_icon-wind.png" alt="">18km/h</span>
    <span><img src="Images/imgi_5_icon-compass.png" alt="">East</span>
  </div>
</div>
`;


    document.getElementById("forecast").innerHTML = html;
  }
}

function displayAnother(forecastDays) {
  var html = "";
  for (var i = 1; i < forecastDays.length; i++) {
    var date = new Date(forecastDays[i].date.replace(" ", "T"));
    html += `
<div class="forecast">
  <div class="forecast-header">
    <div class="day">${days[date.getDay()]}</div>
  </div>
  <div class="forecast-content">
    <div class="forecast-icon">
      <img src="https:${forecastDays[i].day.condition.icon}" alt="" width="48">
    </div>
    <div class="degree">${forecastDays[i].day.maxtemp_c}<sup>o</sup>C</div>
    <small>${forecastDays[i].day.mintemp_c}<sup>o</sup></small>
    <div class="custom">${forecastDays[i].day.condition.text}</div>
  </div>
</div>
`;
  }
  document.getElementById("forecast").innerHTML += html;
}

// Search functionality
document.getElementById("search").addEventListener("keyup", function (event) {
  search(event.target.value);
});


// Auto-detect user location on page load
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(function (position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;

    // call API with lat & lon instead of city name
    search(lat + "," + lon);
  }, function (error) {
    // لو المستخدم رفض السماح → نرجع للقاهرة كـ default
    search("cairo");
  });
} else {
  // لو البراوزر مش بيدعم Geolocation
  search("cairo");
}
