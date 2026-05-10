const newElement = document.createElement('li');

const daftar = document.getElementById('daftar');

newElement.innerText = 'Selamat menikmati!';

daftar.appendChild(newElement);

const elementAwal = document.createElement('li');

elementAwal.innerText = 'Hidupkan kompor.';

const itemAwal = document.getElementById('awal');

daftar.insertBefore(elementAwal, itemAwal);