// рисует мужика с дредами: len - длина, hair - цвет волос, bg - фон
export function dreadSVG(len = 170, hair = '#4a2c1d', bg = '#137c6b') {
  const dread = (d) =>
    `<path d="${d}" fill="none" stroke="${hair}" stroke-width="19" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="19" stroke-dasharray="3 11"/>`
  const side = [-4, -3, -2, 2, 3, 4].map((i) =>
    dread(`M${200 + i * 13} 128Q${200 + i * 36} 60 ${200 + Math.sign(i) * (60 + Math.abs(i) * 18)} ${150 + len}`)).join('')
  const top = [-2, -1, 0, 1, 2].map((i) =>
    dread(`M${200 + i * 22} 135Q${200 + i * 28} 55 ${190 + i * 48} ${62 + Math.abs(i) * 14}`)).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460">
<rect width="400" height="460" fill="${bg}"/>
<path d="M55 460c10-95 75-130 145-130s135 35 145 130z" fill="#1b1b2f"/>
<rect x="170" y="260" width="60" height="85" rx="20" fill="#b97d55"/>
<ellipse cx="200" cy="200" rx="72" ry="92" fill="#cd9267"/>
<path d="M129 210q3 108 71 108t71-108q-25 40-71 34t-71-34z" fill="${hair}"/>
<path d="M140 180h54v18q-5 16-27 16t-27-16zM206 180h54v18q-5 16-27 16t-27-16zM190 182h20v7h-20z" fill="#1b1b2f"/>
<path d="M178 264q22 14 44 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
${top}${side}</svg>`
}
