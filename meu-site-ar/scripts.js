const NUMERO_WHATSAPP = "5585999999999";

const form = document.getElementById("form-contato");
const statusForm = document.getElementById("status-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const servico = document.getElementById("servico").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  const texto = [
    `Olá! Gostaria de solicitar um orçamento.`,
    `Nome: ${nome}`,
    `Telefone: ${telefone}`,
    `Serviço: ${servico}`,
    mensagem ? `Detalhes: ${mensagem}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  statusForm.textContent = "Abrindo o WhatsApp com sua mensagem...";
  window.open(url, "_blank", "noopener,noreferrer");
});