import fs from 'node:fs'
import opentype from 'opentype.js'
import sharp from 'sharp'

// Coordinates follow the original horizontal brand lockup.
const symbol = `<defs>
  <linearGradient id="left" gradientUnits="userSpaceOnUse" x1="275" y1="361" x2="333" y2="488">
    <stop stop-color="#00cfd4"/><stop offset="1" stop-color="#005dfb"/>
  </linearGradient>
  <linearGradient id="right" gradientUnits="userSpaceOnUse" x1="313" y1="349" x2="433" y2="445">
    <stop stop-color="#00cfd4"/><stop offset=".48" stop-color="#098df8"/><stop offset="1" stop-color="#7314fc"/>
  </linearGradient>
  <linearGradient id="loop" gradientUnits="userSpaceOnUse" x1="308" y1="391" x2="513" y2="442">
    <stop stop-color="#00c3df"/><stop offset=".32" stop-color="#174bff"/><stop offset=".66" stop-color="#8110ff"/><stop offset="1" stop-color="#c400f4"/>
  </linearGradient>
</defs>
<g fill="none" stroke-width="17.5" stroke-linecap="round">
  <path stroke="url(#left)" d="M312.6 441.7 274.8 475.3C247 500 214 492.7 208.4 464.5Q204.7 449 219 433L279 365Q293 348 314 348.2"/>
  <path stroke="url(#right)" d="M313 348.2Q331 348 345.6 361.6L430.6 444.3"/>
  <path stroke="url(#loop)" d="M308.5 389.6 393.8 473.5C414 494.6 446.8 497.9 465.4 473L518.5 399C531.6 380 526.9 355.7 510 345.6C493.2 335.5 470 338.6 451.9 355.5L420.2 385.3"/>
</g>`

const letters = `<g fill="#061740" fill-rule="evenodd">
  <path d="M580.4 459.4V354H598L664.7 426.4V354H683.5V459.4H667.3L599.3 385.4V459.4Z"/>
  <path d="M778.6 425.1H713C717.4 448.5 750.4 451.9 763.1 433.9L775.6 443C767 455.6 754.6 461 737.9 461C711.6 461 694.1 443.7 694.1 419.1C694.1 394.3 712.2 376.7 736.8 376.7C765.3 376.7 781.2 397.2 778.6 425.1ZM713.2 410.6H760.6C756.5 386 719.1 386.2 713.2 410.6Z"/>
  <path d="M792.6 355.3H811.5V378.2H834.4V394H811.5V433.1C811.5 446 821.6 447 834.1 441.4L838.4 455.6C818.6 466.5 792.6 461.5 792.6 437.7V394H779.6V378.2H792.6Z"/>
  <path d="M837.8 378.2H857L877.7 433.5L899.6 378.2H913.6L935.6 433.5L956.9 378.2H975.3L944.8 459.4H927.4L906.4 406.1L885.6 459.4H867.8Z"/>
  <path d="M979.5 385.3C994.6 375.7 1021.6 373.6 1036.1 381.5Q1052.1 389.3 1052.1 409V459.4H1033.5V449.4C1018.3 467 973.4 466.4 973.4 435.5C973.4 407 1009.1 404.7 1033.2 412.1C1035.5 388.9 1008.7 388.2 985.5 398.8ZM1033.3 425.3C1021.8 421.5 992 418.5 992 434.7C992 452.6 1033.3 448.2 1033.3 430.3Z"/>
  <path d="M1066.9 344.6H1085.9V459.4H1066.9Z"/>
</g>`

const font = opentype.loadSync('node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff')
const text = font.getPath('INTEGRAÇÃO E SOLUÇÕES DIGITAIS',0,0,100,{letterSpacing:.17})
const {x1,x2,y1,y2} = text.getBoundingBox()
const caption = `<g fill="#061740" transform="translate(521.6 475.5) scale(${572/(x2-x1)} ${30/(y2-y1)}) translate(${-x1} ${-y1})">${text.toSVG(3)}</g>`
const svg = (box,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`
const logo = svg('193 325 906 186',symbol+letters+caption)
const icon = svg('193 325 348 180',symbol)
fs.writeFileSync('public/icon.svg',icon)
fs.writeFileSync('public/netwal.svg',logo)
await sharp(Buffer.from(logo)).resize(3624).png().toFile('public/netwal.png')
await sharp(Buffer.from(icon)).resize(2088).png().toFile('public/simbolo.png')
