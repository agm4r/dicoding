const dicoding = document.getElementById('dicodingLink')
const google = document.getElementById('googleLink')

// InnerText
// dicoding.innerText = 'Belajar Programming di Dicoding'
// google.innerText = 'Mencari sesuatu di Google'

//InnerHTML
dicoding.innerHTML = '<i>Belajar Programming di Dicoding</i>'
google.innerHTML = '<i>Mencari sesuatu di Google</i>'

const buttons = document.getElementsByClassName('button')

for (let button of buttons) {
  button.childNodes[1].style.borderRadius = '4px';
}