const form = document.querySelector("#requestForm");
const successMessage = document.querySelector("#successMessage");
const toggleCareButton = document.querySelector("#toggleCare");
const careList = document.querySelector("#careList");

const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  phone: document.querySelector("#phone"),
  quantity: document.querySelector("#quantity"),
  terms: document.querySelector("#terms")
};

const errors = {
  name: document.querySelector("#nameError"),
  email: document.querySelector("#emailError"),
  phone: document.querySelector("#phoneError"),
  quantity: document.querySelector("#quantityError"),
  product: document.querySelector("#productError"),
  terms: document.querySelector("#termsError")
};

function clearErrors() {
  Object.values(errors).forEach((message) => {
    message.textContent = "";
  });
}

function validateForm() {
  let isValid = true;
  clearErrors();

  if (fields.name.value.trim().length < 3) {
    errors.name.textContent = "Escribe al menos 3 caracteres.";
    isValid = false;
  }

  if (!fields.email.validity.valid) {
    errors.email.textContent = "Ingresa un correo valido.";
    isValid = false;
  }

  if (!/^[0-9]{10}$/.test(fields.phone.value.trim())) {
    errors.phone.textContent = "El telefono debe tener 10 digitos.";
    isValid = false;
  }

  if (!fields.quantity.validity.valid) {
    errors.quantity.textContent = "Elige una cantidad entre 1 y 20.";
    isValid = false;
  }

  if (!document.querySelector("input[name='product']:checked")) {
    errors.product.textContent = "Selecciona un producto.";
    isValid = false;
  }

  if (!fields.terms.checked) {
    errors.terms.textContent = "Debes aceptar el contacto.";
    isValid = false;
  }

  return isValid;
}

toggleCareButton.addEventListener("click", () => {
  const isHidden = careList.classList.toggle("hidden");
  toggleCareButton.textContent = isHidden ? "Ver recomendaciones" : "Ocultar recomendaciones";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  if (!validateForm()) {
    return;
  }

  const selectedProduct = document.querySelector("input[name='product']:checked").value;
  successMessage.textContent = `Gracias, ${fields.name.value.trim()}. Recibimos tu solicitud de ${selectedProduct}.`;
  form.reset();
});
