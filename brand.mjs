import fs from 'node:fs'
import opentype from 'opentype.js'
import sharp from 'sharp'
const icon=fs.readFileSync('public/icon.svg','utf8')
function label(word,weight,y,height){
  const font=opentype.loadSync('node_modules/@fontsource/montserrat/files/montserrat-latin-'+weight+'-normal.woff')
  const path=font.getPath(word,0,0,100,{letterSpacing:weight===700?0:-.055})
  const {x1,x2,y1,y2}=path.getBoundingBox()
  return '<g fill="#0b1d40" transform="translate(178 '+y+') scale('+250/(x2-x1)+' '+height/(y2-y1)+') translate('+(-x1)+' '+(-y1)+')">'+path.toSVG(3)+'</g>'
}
const logo=icon.replace('160 90','435 90').replace('</svg>',label('Netwal',800,4,59)+label('INTEGRAÇÕES E SOLUÇÕES DIGITAIS',700,69,15)+'</svg>')
fs.writeFileSync('public/netwal.svg',logo)
await sharp(Buffer.from(logo)).resize(2610).png().toFile('public/netwal.png')
await sharp(Buffer.from(icon)).resize(1280).png().toFile('public/simbolo.png')
