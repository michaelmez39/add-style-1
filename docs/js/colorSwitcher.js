const THEME = "theme"
const DARK = "dark"
const LIGHT = "light"

const getTheme = () => localStorage.getItem(THEME) ?? LIGHT

function setTheme(theme) {
  const logoNode = document.getElementById("logo")
  const bodyNode = document.getElementsByTagName("body")[0]
  localStorage.setItem(THEME, theme)
  logoNode.src = theme === DARK ? "img/logo-add-light.png" : "img/logo-add.png"
  bodyNode.setAttribute("data-bs-theme", theme)
}

document.addEventListener('DOMContentLoaded', _loaded => {
  const colorSwitcher = document.getElementById("switchCheckDefault")
  colorSwitcher.checked = getTheme() === DARK ? "on" : false
  setTheme(getTheme())
})

function handleColorChange (e) {
  const theme = e.currentTarget.checked ? DARK : LIGHT
  setTheme(theme)
}

