const gambar = document.getElementById('gambar')
const button = document.querySelectorAll('.button')[3]

gambar.setAttribute('width', '300')
gambar.setAttribute('height', '215')

const playButton = button.childNodes[1]

playButton.setAttribute('disabled', 'disabled')