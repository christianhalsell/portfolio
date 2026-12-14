const form = document.getElementById('form');
const result = document.getElementById('result');

if (form && result) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const json = JSON.stringify(Object.fromEntries(new FormData(form)));

    result.style.display = 'block';
    result.textContent = 'Please wait...';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: json
    })
      .then(async (response) => {
        const data = await response.json();
        result.textContent = data.message;
        if (response.ok) {
          form.reset();
        } else {
          console.log(response);
        }
      })
      .catch((error) => {
        console.log(error);
        result.textContent = 'Something went wrong!';
      })
      .then(function () {
        setTimeout(() => {
          result.style.display = 'none';
        }, 3000);
      });
  });
}
