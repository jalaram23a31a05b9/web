const whatsappButton = document.getElementById('whatsappChat');
const whatsappUrl = 'https://wa.me/919704888709?text=Hello%20I%20visited%20your%20website%20and%20I%20want%20more%20information';

if (whatsappButton) {
  whatsappButton.addEventListener('click', () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
