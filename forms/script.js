const form = document.getElementById("registerForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const modal = document.getElementById("successModal");
const closeModalButton = document.getElementById("closeModal");

const regex = /^\d{11}$/;

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  emailError.textContent = "";
  passwordError.textContent = "";

  let hasError = false;

  //   if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
  //     emailError.textContent = "არასწორი Email, გთხოვთ გამოიყენოთ @ და . სიმბოლო";
  //     hasError = true;
  //   }

  if (passwordInput.value.length < 6) {
    passwordError.textContent = "პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან";
    hasError = true;
  }

  if (hasError) {
    console.error("ფორმამ ვერ გაიარა ვალიდაცია");
    return;
  }

  const userInfo = {
    username: emailInput.value,
    password: passwordInput.value,
  };

  try {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userInfo),
    });

    const result = await response.json();
    if (result?.token) {
      modal.style.display = "block";
      form.reset();
    }
  } catch (error) {
    alert("სახელი ან პაროლი არასწორია");
    console.error("error: ", error);
  }

  //   modal.style.display = "block";
});

closeModalButton.addEventListener("click", () => {
  modal.style.display = "none";
  window.location.href = "./products/products.html";
});
