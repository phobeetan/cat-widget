window.addEventListener('DOMContentLoaded', () => {

const cat = document.getElementById('cat')
const feedBtn = document.getElementById('feed')
const fill = document.getElementById('fill')

let hunger = 100
const bar = document.getElementById('bar')

function updateBar(){
  const frame = Math.round(hunger/10)
  bar.src = `assets/bar_${frame}.png`
}
setInterval(() => {
  hunger = Math.max(0, hunger-1)
  updateBar()
}, 1000)

feedBtn.addEventListener('click', () => { 
  
  hunger = Math.min(100, hunger + 10)
  updateBar()
  
})
updateBar()

})