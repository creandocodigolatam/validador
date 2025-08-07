function esContraseñaSegura(password) {
  // Mínimo 8 caracteres
  if (password.length < 8) return false;

  // Al menos una mayúscula
  const tieneMayuscula = /[A-Z]/.test(password);

  // Al menos un número
  const tieneNumero = /[0-9]/.test(password);

  // Al menos un símbolo (consideramos símbolos comunes)
  const tieneSimbolo = /[!@#$%^&*(),.?":{}|<>_\-\\\/[\];']/ .test(password);

  return tieneMayuscula && tieneNumero && tieneSimbolo;
}

document.getElementById("validateBtn").addEventListener("click", () => {
  const passwordInput = document.getElementById("passwordInput").value.trim();
  const messageDiv = document.getElementById("message");

  if (!passwordInput) {
    messageDiv.textContent = "Por favor, ingresa una contraseña.";
    messageDiv.className = "message error";
    return;
  }

  if (esContraseñaSegura(passwordInput)) {
    messageDiv.textContent = "✅ Tu contraseña es segura.";
    messageDiv.className = "message success";
  } else {
    messageDiv.textContent = "❌ La contraseña debe tener mínimo 8 caracteres, al menos una mayúscula, un número y un símbolo.";
    messageDiv.className = "message error";
  }
});
