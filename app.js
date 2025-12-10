const images = ['MarkKolk.PNG', 'MarkKolk1.png', 'MarkKolk2.jpg', 'MarkKolk3.jpg'];
const targetImage = document.querySelector('.profile-image img');
let i = 1;

targetImage.addEventListener('click', () => {

  targetImage.style.opacity = '0';

  setTimeout(() => {

    if (i === images.length - 1) {
      i = 0;
    }

    targetImage.src = 'img/' + images[i];
    i++;

    targetImage.style.opacity = '1';

  }, 200);

});