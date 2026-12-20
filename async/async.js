let users = [];
function renderUsers() {
  const cardsContainer = document.getElementById("cards-container");
  const statusMessage = document.getElementById("status-message");
  if (users.length === 0) {
    statusMessage.textContent = "Нет пользователей для отображения";
    return;
  }
  const displayedCards = cardsContainer.querySelectorAll(".user-card");

  if (displayedCards.length === users.length) {
    statusMessage.textContent = "Все пользователи уже отображены!";
    return;
  }
  users.forEach(function (user) {
    // Здесь будет код создания карточки
    const existingCard = cardsContainer.querySelector(
      `[data-user-id="${user.id}"]`,
    );

    if (existingCard) {
      return;
    }
    const card = document.createElement("div");

    card.classList.add("user-card");

    card.dataset.userId = user.id;

    card.innerHTML = `
  <h2>${user.name} ${user.surname}</h2>
  <p>Email: ${user.email}</p>
  <p>Возраст: ${user.age}</p>
`;

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Удалить";
    deleteBtn.classList.add("delete-btn");

    card.append(deleteBtn);

    deleteBtn.addEventListener("click", function () {
      users = users.filter(function (item) {
        return item.id !== user.id;
      });

      localStorage.setItem("users", JSON.stringify(users));

      card.remove();
    });

    cardsContainer.append(card);
  });
}

async function fetchUsers() {
  const statusMessage = document.getElementById("status-message");

  try {
    const savedUsers = localStorage.getItem("users");

    if (savedUsers !== null) {
      users = JSON.parse(savedUsers);
    } else {
      await new Promise((resolve) => {
        setTimeout(() => {
          console.log("Данные загружаются");
          resolve();
        }, 2000);
      });

      const response = await fetch("./users.json");

      if (!response.ok) {
        throw new Error("Не удалось загрузить пользователей");
      }

      const data = await response.json();

      users = data.users;

      localStorage.setItem("users", JSON.stringify(users));
    }

    renderUsers();
    console.log(users);

    if (users.length > 0) {
      statusMessage.textContent = "Данные успешно загружены!";
    }
  } catch (error) {
    statusMessage.textContent = "Ошибка при загрузке данных";
    console.log(error);
  }
}
const cardsContainer = document.getElementById("cards-container");
const deleteAllBtn = document.getElementById("delete-all-btn");
deleteAllBtn.addEventListener("click", function () {
  cardsContainer.innerHTML = "";
  users = [];
  localStorage.setItem("users", JSON.stringify(users));
});
const getAllBtn = document.getElementById("get-all-btn");

getAllBtn.addEventListener("click", function () {
  renderUsers();
});
fetchUsers();
