const whatsappNumber = "5571991110625";
const whatsappMessage = "Ola! Quero saber mais sobre o Mounjax para emagrecimento.";

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

const topButton = document.getElementById("whatsappBtn");
const bottomButton = document.getElementById("whatsappBtnBottom");

if (topButton) {
  topButton.href = whatsappUrl;
}

if (bottomButton) {
  bottomButton.href = whatsappUrl;
}
