import './style.css'
import { dreadSVG } from './dreads.js'

const builder = document.querySelector('#builder')

function update() {
  const len = builder.querySelector('[name=len]:checked')
  const hair = builder.querySelector('[name=hair]:checked').value
  document.querySelector('#preview').innerHTML = dreadSVG(Number(len.value), hair)
  const price = Number(len.dataset.price).toLocaleString('ru-RU')
  document.querySelector('#price').textContent = `Примерно ${price} ₸`
}

builder.addEventListener('change', update)
update()
document.querySelector('#year').textContent = new Date().getFullYear()
