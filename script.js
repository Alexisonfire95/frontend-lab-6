const API_URL = "https://randomuser.me/api";

const loadButton = document.getElementById("load-user-btn");
const statusMessage = document.getElementById("status-message");
const userCard = document.getElementById("user-card");
const avatarBox = document.getElementById("avatar-box");
const userName = document.getElementById("user-name");
const userCity = document.getElementById("user-city");
const userCountry = document.getElementById("user-country");
const userPostcode = document.getElementById("user-postcode");
const loaderOverlay = document.getElementById("loader-overlay");
const errorBox = document.getElementById("error-box");

function fetchRandomUser() {
  return fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (!data.results || !data.results.length) {
        throw new Error("Порожня відповідь сервера");
      }
      return data.results[0];
    });
}

function setLoadingState(isLoading) {
  loadButton.disabled = isLoading;
  loaderOverlay.classList.toggle("is-visible", isLoading);

  if (isLoading) {
    userCard.classList.add("is-visible");
    statusMessage.textContent = "Завантаження...";
  }
}

function renderUser(user) {
  const fullName = `${user.name.first} ${user.name.last}`;

  avatarBox.textContent = "";
  const img = document.createElement("img");
  img.src = user.picture.large;
  img.alt = fullName;
  avatarBox.appendChild(img);

  userName.textContent = fullName;
  userCity.textContent = user.location.city;
  userCountry.textContent = user.location.country;
  userPostcode.textContent = String(user.location.postcode);
  statusMessage.textContent = "Дані успішно завантажено";
}

function showError(message) {
  userCard.classList.remove("is-visible");
  statusMessage.textContent = "";
  errorBox.textContent = `Не вдалося отримати дані користувача: ${message}`;
  errorBox.classList.add("is-visible");
}

function clearError() {
  errorBox.classList.remove("is-visible");
  errorBox.textContent = "";
}

loadButton.addEventListener("click", () => {
  clearError();
  setLoadingState(true);

  fetchRandomUser()
    .then((user) => {
      renderUser(user);
    })
    .catch((error) => {
      showError(error.message);
    })
    .finally(() => {
      setLoadingState(false);
    });
});
