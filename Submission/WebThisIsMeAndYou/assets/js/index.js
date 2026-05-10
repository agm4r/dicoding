const CACHE_KEY = 'songs'

let songs = []

function checkForStorage() {
  return typeof(Storage) != 'undefined'
}

function checkSongsInStorage() {
  if (checkForStorage()) {
    const songsStorage = JSON.parse(localStorage.getItem(CACHE_KEY))
    
    const songsStorageIsDefined = songsStorage !== null
    const songsStorageIsArray = Array.isArray(songsStorage)
    
    if (songsStorageIsDefined && songsStorageIsArray) {
      songs = songsStorage
    } else {
      localStorage.setItem(CACHE_KEY, JSON.stringify(songs))
    }
  }
}


function addSong(event) {
  checkSongsInStorage()
  
  const value = event.song.value
  const valueString = JSON.stringify([...songs, value])
  
  localStorage.setItem(CACHE_KEY, valueString)
  
  renderListSongs()
}

function removeSong(index) {
  const filterSongsByIndex = songs.filter((_v, indexValue) => indexValue !== index)
  
  localStorage.setItem(CACHE_KEY, JSON.stringify(filterSongsByIndex))  
  
  renderListSongs()
}

function renderListSongs() {
  checkSongsInStorage()
  
  let songsList = document.querySelector('#songs-list')

  songsList.innerHTML = ''

  songs.map((song, index) => {
    let row = document.createElement('li');
  
    console.log(song)
    
    row.innerHTML += song + `<button class="remove" onclick="removeSong(${index})">x</button>`
  
    songsList.appendChild(row)
  })
}