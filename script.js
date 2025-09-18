function login(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const msg = document.getElementById("msg");

  if (usuario === "admin" && senha === "1234") {
    msg.style.color = "green";
    msg.textContent = "Login realizado com sucesso!";
  } else {
    msg.style.color = "red";
    msg.textContent = "Usuário ou senha inválidos.";
  }
}