console.log("renderer.js loaded ✅")

const cat = document.getElementById('cat')
const feedBtn = document.getElementById('feed')

feedBtn.addEventListener('click', () => {
  console.log("Feed button clicked!") // check console
  cat.textContent = '🍣🐱'            // change cat
})