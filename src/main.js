import './style.css'

const menuButton = document.querySelector('#menu-button')
const mobileMenu = document.querySelector('#mobile-menu')
const mobileLinks = document.querySelectorAll('.mobile-link')

menuButton.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden')

  mobileMenu.classList.toggle('hidden')
  menuButton.setAttribute('aria-expanded', String(!isOpen))
  menuButton.setAttribute(
    'aria-label',
    isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi'
  )
  menuButton.textContent = isOpen ? '☰' : '✕'
})

// Tutup menu setelah link diklik
mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden')
    menuButton.textContent = '☰'
    menuButton.setAttribute('aria-expanded', 'false')
    menuButton.setAttribute('aria-label', 'Buka menu navigasi')
  })
})
