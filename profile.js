fetch('profile.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('email').textContent = data.email;
    document.getElementById('telefon').textContent = data.telefon;
    document.getElementById('linn').textContent = data.linn;
  })