import {cityMap} from './cityMap'
import './manuscript.css'

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const place=(x,y,art,s=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${art}</g>`
const rose=(r,n=12)=>repeat(n,i=>`<ellipse cy="${-.59*r}" rx="${r*1.24/n}" ry="${.42*r}" transform="rotate(${i*360/n})" fill="${i%2?'#e99141':'#ffda86'}"/>`)+`<circle r="${.22*r}" fill="#903d27"/>`
const tree=`<path d="M0 2v2M-2 4h4"/><path d="M-1 2Q-4 2-3 0Q-4-2-2-2Q0-5 2-2Q4-2 3 0Q4 2 1 2Z" fill="#527458"/><path d="M-2 0Q-1-2 1-2M-1 1L2 0" stroke="#c1c679"/>`
const pavilion=`<rect x="-4" y="-4" width="8" height="8" fill="#ac4e31"/><rect x="-3.4" y="-3.4" width="6.8" height="6.8" fill="#ffdfa2"/><circle r="3.2" fill="#cf7435"/>${rose(3,10)}`
const waves=repeat(12,i=>`<path d="M${-6+i} -5q-1 1 0 2t0 2t0 2t0 2t0 2" stroke="#f5ebbe" stroke-width=".16" opacity=".66"/>`)
const skiff='<path d="M0 -5Q4 0 0 5Q-4 0 0-5" fill="#7c3a27"/><path d="M-1-2H1V2H-1Z" fill="#ffd991"/><path d="M-3 1L3-1"/>'
const leaf=(x,z)=>place(x,z,tree,.75)
const palace=`<path d="M-22-41H22V-8H-22Z" fill="#97422c"/><path d="M-20-39H20V-10H-20Z" fill="#ffdea0"/>
 ${repeat(3,i=>`<rect x="${-16+i*2}" y="${-36+i*2}" width="${32-i*4}" height="${24-i*4}" fill="${i===1?'#e6a343':'#ffdd9b'}"/>`)}
 ${place(0,-24,'<circle r="10" fill="#b95e2a"/>'+rose(9.7,18)+'<circle r="5" fill="#0c6967"/>'+rose(4.8))}
 ${[-1,1].map(a=>place(a*15,-33,pavilion,.94)+place(a*15,-15,pavilion,.94)+place(a*22,-24,pavilion,.87)).join('')}
 ${repeat(7,i=>`<path d="M-7 ${-8+i*.85}h14" stroke-width=".46"/>`)}`
function cityArt(){
 return `<defs>
 <radialGradient id="vellum"><stop stop-color="#ffecc1"/><stop offset=".82" stop-color="#f0cc8e"/><stop offset="1" stop-color="#dba664"/></radialGradient>
 <linearGradient id="river"><stop stop-color="#367f78"/><stop offset=".48" stop-color="#78b4a5"/><stop offset="1" stop-color="#287d80"/></linearGradient>
 <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse">${repeat(45,i=>`<path d="M${i*3.571%7} ${i*i*.293%7}l.29 .08" stroke="#814420" stroke-width=".15"/>`)}</pattern>
 </defs>
 <rect x="-68" y="-64" width="166" height="128" fill="url(#vellum)"/>
 <g fill="none" stroke="#703923" stroke-width=".29" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-69 56Q-19 51 22 55Q58 62 51 28L52 17V-11Q56-28 51-39L46-65H99V65H-69Z" fill="url(#river)"/>
 ${repeat(18,i=>`<path d="M${54+i*2.4} -65q-2 10 0 20t0 20t0 20t0 20t0 20t0 20t0 20" opacity=".51" stroke="#e8edcb" stroke-width=".21"/>`)}
 ${repeat(48,i=>`<path d="M${55+i*19.091%36} ${i*14.23%117-58}q2 -1 4 0t4 0" stroke="#eff1c4" stroke-width=".24"/>`)}
 <path d="M-50-52H44L50-45V48L43 54H-45L-50 48Z" stroke-width=".95" fill="#f6daa4"/>
 <path d="M-48-50H44L48-45V47L42 52H-43L-48 47Z" stroke-width=".35"/>
 ${['#b47446','#fff0bf'].map((c,i)=>`<path d="M0 54V-7M-42 4H50M-35 29H37M-25-45V40M24-10V40M-41-28H-25M39-43V40" stroke="${c}" stroke-width="${i?3.1:3.8}"/>`).join('')}
 <path d="M-3.5 54V-4H3.5V54" fill="#ffeebc"/>
 ${[-1,1].map(a=>repeat(13,i=>leaf(41*a,-43+i*7))+repeat(6,i=>leaf(17*a,1+i*6))+repeat(6,i=>place(a*(4+8*i),-46,pavilion,.79))+repeat(3,i=>place(a*33,35-i*28,pavilion,.83))).join('')}
 ${palace}
 ${[-1,1].map(a=>repeat(7,i=>place(a*10,7+i*4.1,`<rect x="-2.56" y="-1.69" width="5.12" height="3.38" fill="${['#b73a2e','#e99e2b','#236e71'][i%3]}"/><path d="M-2.42-1.5L0 0L2.42-1.5M0 0v1.6" stroke="#fff2c0"/>`))).join('')}
 <path d="M-19 37H19V41H-19Z" fill="#b85d37"/>
 ${[-17,-9,9,17].map(x=>place(x,39,pavilion,abs(x)===9?1:.64)).join('')}
 <path d="M-4 42V38Q0 32 4 38V42" fill="#fff0bf"/>
 <path d="M-4 36L-2 39L-4 38M4 36L2 39L4 38" fill="#b06022"/>
 <rect x="18" y="-6" width="14" height="28" fill="#64a897"/>
 ${repeat(2,i=>place(25,1+i*14,waves,1.1))}
 ${repeat(13,i=>place(19.4+(i*4.32)%11,-4+i*1.94,rose(1.1,6),.94))}
 <path d="M16 6H34V10H16Z" fill="#ffecbe"/><path d="M16 7H34M16 9H34"/>
 ${repeat(15,i=>`<path d="M${36+i} -9v26" stroke="${i%2?'#b57849':'#703923'}" stroke-width=".61"/>`)}
 ${place(49,-12,pavilion,.85)}${[-5,4,13].map(z=>place(57,z,skiff,.86,88)).join('')}
 ${place(77,-21,skiff,1.3,25)}${place(69,40,skiff,.95,-24)}
 <rect x="-36" y="2" width="14" height="14" fill="#629ea2"/>${place(-29,9,waves)}
 ${place(-29,9,'<circle r="4" fill="#aa3f2f"/><circle r="3" fill="#ffefba"/><circle r="1.8" fill="#087c80"/><circle r=".7" fill="#ebb452"/><path d="M0 0l5-5m-1 0h1v1"/>')}
 <path d="M-34 26V21H-18V30H-34Z" fill="#ae5936"/><path d="M-34 26H-18M-29 21V30M-24 21V30" stroke="#ffdda2"/>
 ${repeat(13,i=>place(-59+Math.sin(i*9)*3,i*8-48,tree,.74))}
 ${place(-56,-49,`<circle r="8.6" fill="#f8d99f"/>${rose(8,8)}<path d="M0-8L2 4L0 2L-2 4Z" fill="#164647"/><text y="-9.5" font-size="4.2" fill="#623314" stroke="none" text-anchor="middle">N</text>`)}
 <text x="76" y="0" fill="#fff5c9" stroke="none" font-size="5" letter-spacing="1.2" text-anchor="middle" transform="rotate(-90 76 0)">YAMUNA</text>
 <rect x="-68" y="-64" width="166" height="128" fill="url(#grain)" opacity=".55" stroke="none"/>
 <rect x="-66" y="-62" width="162" height="124" stroke="#fce2a2" stroke-width=".74"/>
 </g>`
}
const abs=Math.abs
const plan=cityArt()
type DispatchPin={x:number,z:number,stage:string}
export function atlas(landmarks,visited,free,pos,yaw,day,task,rider?:DispatchPin,tracked:number|null=null){
 if(!day)return cityMap(landmarks,visited,free,pos,task,rider,tracked,plan)
 const allowed=name=>free||visited.has(name)
 const pin=(i,n,x,z)=>`<g ${allowed(n)?'data-a="map'+i+'"':''} transform="translate(${x} ${z})">
  <circle r="5.12" fill="${allowed(n)?'#652217':'#77634d'}" stroke="#fff1ba" stroke-width=".65"/>
  <text y="2.28" fill="#ffefd2" font-size="6.7" text-anchor="middle">${i+1}</text><circle r="6.8" fill="transparent"/></g>`
 const list=landmarks.map(([n],i)=>`<button ${task?.place===i?'aria-current="step"':''} ${allowed(n)?'data-a="map'+i+'"':`disabled aria-label="${n}, travel locked until visited"`}><span>${i+1}</span>${n}${allowed(n)?'':'<i aria-label="Travel locked until visited"></i>'}</button>`).join('')
 return `<aside class="atlas${task?' guided':''}"><h3>Indraprastha</h3>
 <svg aria-label="City map" viewBox="-68 -64 166 128">${plan}${landmarks.map(([n,x,z],i)=>pin(i,n,x,z)).join('')}</svg>
 <div class="places">${list}<button data-a="Back">Back</button></div>
 <p>Return to a place you have visited</p></aside>`
}

const stories={
 'Lanterns on the Yamuna':'I rowed from the royal steps to the three lotus lamps. Their flames marked a path back across the water. An imagined river tradition.',
 'The blue standard':'In an imagined practice, I slowed down for the rider who hesitated. We reached the blue flag together. Abhimanyu did not return from the formation.',
 'The straw targets':'I let the mare keep her rhythm and waited for the straw circles to pass my bow. An imagined exercise at the Royal Stables.',
 'The rooftop sundial':'Beside the watch gong, a ladder leads to the silk roofs. From the dial, frame the gold spire of Maya Sabha.',
 'The palace bearing':'I set the sight on the palace spire. Sahadeva keeps a star chart in the eastern hall of Maya Sabha. An imagined episode.',
 'The watch fires':'From the eastern stair I called the watch. Fire answered fire above the moat. The guarded walls and iron wheels appear in the Adi Parva, chapter 199. The signal is imagined.',
 'The chariot dialogue':'Krishna asks Arjuna to act without claiming the result, meet success and failure evenly, and reflect before choosing. Bhagavad Gita 2.47, 2.48 and 18.63, paraphrased.', 'The return crossing':'You returned in a practice exercise. In the epic the warriors who promised to follow could not reach Abhimanyu. He did not return.',
 'Hall of Mirrors':'You followed a corridor hidden in the west mirror. On the far side of a hundred pillars, the sun wheel was only a few steps away.',
 'Celestial observatory':'You sighted the brightest star on Sahadeva’s chart. Its golden circle now marks your observation.',
 Panchajanya:'The conch of Krishna. Its call carried you from the hall of illusions to the space between two armies.',
 'Golden fish':'You read the water and shot upward. This practice combines the high opening at Draupadi’s contest with a fish from another telling.',
 'Heart of the formation':'You reached the center of an invented drill. In the epic, Jayadratha sealed the path behind Abhimanyu and held back his allies.',
}
const drawings={
 'Lanterns on the Yamuna':'<path fill="#ff9492" d="M0 14Q-19 13-24-4Q-10-4 0 7Q10-4 24-4Q19 13 0 14"/><path fill="#ffd66e" d="M0 5Q-12-3 2-23Q12-4 0 5"/><path stroke="#147675" d="M-20 18H20M-10 22H10"/>',
 'The blue standard':'<path d="M-13 24V-21H17V4H-13" fill="#11769b" stroke="#ffe3a1" stroke-width="3"/><circle cx="2" cy="-9" r="7" fill="none" stroke="#ffd270" stroke-width="2"/><path d="M2-16V-2M-5-9H9" stroke="#ffdf91" stroke-width="2"/>',
 'The straw targets':'<circle r="22" fill="#dda048" stroke="#ffde99" stroke-width="4" stroke-dasharray="2 2"/><circle r="17" fill="#08625e"/><circle r="13" fill="#ffe4a8"/><circle r="9" fill="#ac3318"/><path d="M0 0L23-23M15-15V-22L21-28M15-15H22L28-21" stroke="#ffdf91" stroke-width="3" fill="none"/>',
 'The palace bearing':'<path d="M-20 17H20V13H15Q15 0 0-12Q-15 0-15 13H-20Z" fill="#f7ae44"/><path d="M0-12V-25L10-21L0-18" stroke="#ffd077" fill="#c03623"/><circle r="16" stroke="#fff3bd" stroke-width="2" fill="none"/><path d="M-23 0H-12M12 0H23M0 12V23" stroke="#fff3bd"/>',
 'The rooftop sundial':'<ellipse cy="6" rx="25" ry="15" fill="#1c716c" stroke="#ffdb88" stroke-width="3"/><path d="M0 6L-18 12L-14 14Z" fill="#052532"/><path d="M0 6V-20L10 5Z" fill="#f6b840" stroke="#ffeeb6"/><circle cx="16" cy="-16" r="6" fill="#ffdc74"/>',
 'The watch fires':'<path fill="#efad41" d="M0 -24Q5 -14 3 -5L12 -12Q25 9 0 18Q-22 14 -15 -10L-8 -4Q-10 -15 0 -24"/><path fill="#fff1ac" d="M1 -7Q16 7 0 15Q-10 10 1 -7"/><path stroke="#ebbf73" stroke-width="3" d="M-17 16H17M-9 21H9"/>',
 'The palace warning':`<path d="M-17 21V-21" stroke="#f9ca70" stroke-width="3"/><circle cx="-17" cy="-22" r="3" fill="#ffecaa"/>
  <path d="M-15-18C-1-25 4-10 21-16L13-4 22 9C8 15-4 1-15 8Z" fill="#ba3821" stroke="#ffdb88"/>
  <path d="M-12-15C0-20 5-8 16-12M-12 4C-2 0 5 10 16 6" fill="none" stroke="#ef9953"/>
  ${place(-2,-6,rose(6,8),1)}`,
 'Hall of Mirrors':'<path d="M-21 22V-6Q0-34 21-6V22Z" fill="#17515c" stroke="#ffc977"/><path d="M-15 22V-5Q0-25 15-5V22M-9 22V-4Q0-16 9-4V22" fill="none" stroke="#ffd994" stroke-width="2"/><circle cy="3" r="5" fill="#ffce62"/>',
 'Celestial observatory':'<circle r="21" fill="#171c42" stroke="#ffcf71"/><ellipse rx="20" ry="9" transform="rotate(-33)" fill="none" stroke="#ffe3ac"/><path d="M0-18L3-3L16 0L3 3L0 18L-3 3L-16 0L-3-3Z" fill="#ffd878"/><circle cx="13" cy="-11" r="3" fill="#ffffff"/>',
 'Peacock feather':'<path d="M-19 26Q-6 2 15-16" stroke="#f8d685" stroke-width="2"/><path d="M-12 12Q-11-29 17-23Q37-4-12 12" fill="#288672"/><ellipse cx="9" cy="-10" rx="9" ry="11" fill="#dfaa49"/><circle cx="9" cy="-9" r="6" fill="#216798"/><circle cx="9" cy="-9" r="3" fill="#11172b"/>',
 Panchajanya:'<path d="M-23 21Q-17 12-18 1C-22-14-5-29 10-20Q24-12 21 4Q18 19 1 17Q-12 15-23 21Z" fill="#fff2c8"/><path d="M-17-6Q-9 18 14 12M-13-13Q-8 8 21 6M-8-18Q-4 1 21-2M-1-20Q4-4 20-8" fill="none" stroke="#b87538" stroke-width="2"/><path d="M-22 20Q-16 6-9 13Z" fill="#a84c32"/>',
 'Golden fish':'<path d="M6-27L8-20L15-18L8-16L6-10L4-16L-3-18L4-20Z" fill="#fffac2" stroke="#fbc347"/><path d="M-15 0Q0-18 22 0Q0 18-15 0L-25 9L-23-10Z" fill="#f6b036"/><path d="M-7-6L2-14L8-6M-5 6L2 13L7 7" fill="#da5d27"/><circle cx="13" cy="-1" r="2" fill="#162d31"/><path d="M-9-3Q-6 0-9 3M-4-5Q1 0-4 5M1-6Q6 0 1 6" fill="none"/><path d="M-25 16q6-3 12 0t12 0t12 0t12 0" fill="none" stroke="#53c1c0"/>',
 Treasury:'<path d="M-19-1V-8Q-18-16-11-16H11Q19-16 19-8V13H-19Z" fill="#9e3620"/><path d="M-19-1H19M-13-15V12M13-15V12" stroke-width="3" stroke="#f4ae35"/><rect x="-4" y="-5" width="8" height="10" fill="#ffd882"/><circle r="2" fill="#006864"/>',
 Manuscripts:'<path d="M-20-13Q-10-16 0-9Q10-16 20-13V15Q10 12 0 18Q-10 12-20 15Z" fill="#ffe1a3"/><path d="M0-9V18M-16-6L-4-3M-16 0L-4 3M-16 6L-4 9M4-3L16-6M4 3L16 0M4 9L16 6" fill="none" stroke="#913c29"/>',
 Gandiva:'<path d="M-13-23Q-20-12-10 0Q-20 12-13 23L7 0Z" fill="none" stroke="#fce294"/><path d="M-13-23Q-20-12-10 0Q-20 12-13 23" fill="none" stroke="#ea9a32" stroke-width="3"/><path d="M-25 0H15L23-5V5L15 0M-25 0L-18-4V4Z" fill="#ffca6f" stroke="#ffe3b0"/>',
 Chakra:'<circle r="19" fill="#993518"/>'+rose(19,16)+'<circle r="6" fill="#0e474d"/>',
}
function miniature(name){
 if(name==='Heart of the formation')return place(0,0,miniature('Chakravyuha'),.99,53)+'<circle r="12" fill="#9b3824"/>'+rose(11,8)
 if(name==='Chakravyuha')return repeat(7,i=>`<circle r="${3+i*3.2}" fill="none" stroke="${i%2?'#f5ab56':'#ffecb0'}" stroke-width="1.9" stroke-dasharray="${(3+i*3.2)*1.29} ${(3+i*3.2)*.28}" transform="rotate(${i*28})"/>`)
 if(drawings[name])return drawings[name]
 const i=['Yudhishthira','Bhima','Arjuna','Nakula','Sahadeva','Draupadi','Krishna'].indexOf(name)
 if(i<0)return rose(23)
 const dress=['#f7de9a','#b44126','#bb551b','#178260','#275280','#aa1f46','#115cb2'][i]
 return `<path d="M-15 10Q-24-23 0-19Q20-19 15 11" fill="#291823"/>
 <path d="M-22 23Q-19 5 -6 4H7Q21 6 22 23" fill="${dress}"/>
 <path d="M-8 8V0L-12-7Q-12-17 4-17Q11-17 11-10L15-3H11Q9 5 4 4V10Q-4 15-8 8" fill="${i===6?'#5d8abb':'#bf743d'}"/>
 <path d="M2-8Q6-10 8-7M4 0H9" fill="none"/><circle cx="6" cy="-6" r="1.1"/><circle cx="-7" cy="-1" r="2.8" fill="#f9c752"/>
 <path d="M-14-11L-17-21L-7-17L0-25L6-17L13-21L12-11Z" fill="#fbbe4c"/>
 <circle cy="-15" r="3" fill="${dress}"/><path d="M-15 10Q-1 25 13 10" stroke="#ffe4a6" stroke-width="2" fill="none"/>
 ${i===1?'<path d="M-24 9L-6 23" stroke="#f9c752" stroke-width="3"/><circle cx="-20" cy="12" r="6" fill="#fab44a"/>':i===5?place(-13,12,rose(9,8)):i===4?place(-15,12,rose(10,5)):i===0?'<path d="M-9 0Q-8 18 10 15L11 0Q6 5-5 1" fill="#fff2c5"/>':''}
 ${i===6?place(-10,-12,drawings['Peacock feather'],.44,-36):i===2?place(-17,6,drawings.Gandiva,.64,33):''}`
}
function jewel(name){
 return `<svg aria-hidden="true" viewBox="-34 -34 68 68"><circle r="32" fill="#b87131" stroke="#efc77e"/><circle r="29.5" fill="#113f47" stroke="#ffdb91"/><g stroke="#6b311f" stroke-width="1.2">${miniature(name)}</g></svg>`
}
export function journal(found,lore,stage?:string){
 const warning=stage==='warn'?'The rider stayed with the girl. I must carry word to the guards at the palace steps.':
  stage==='warned'?'The rider stayed with the girl. When I reached the steps, the palace guards raised their red standards.':
  stage==='help'?'I stayed to help the girl find her mother. The rider galloped on to the palace.':
  'Mother and child are together again. The red standards tell me the rider reached the palace.'
 const entries={...stories,'The palace warning':warning}
 if(found.has('The palace bearing')&&found.has('Celestial observatory'))entries['The palace bearing']='The gold spire and the brightest point on Sahadeva’s chart now share one mark. A star shines on the rooftop dial. An imagined episode.'
 if(found.has('Celestial observatory')&&!found.has('The palace bearing'))entries['Celestial observatory']+=' Try the rooftop sight above the bazaar, up the ladder beside the watch gong.'
 const records=[...found].filter(name=>Object.hasOwn(entries,name)||lore.some(([n])=>n===name)).map(name=>`<article>${jewel(name)}<div><b>${name}</b><p>${entries[name]||lore.find(([n])=>n===name)?.[1]||'A keepsake of Indraprastha.'}</p></div></article>`)
 return `<aside class="journal"><h3>Discoveries</h3><div class="leaves">${records.length?records.join(''):`<div class="unwritten">${jewel('Peacock feather')}<p>Follow the avenue past the gate.<br>Meet Bhima beside the bazaar stalls to begin your journal.</p></div>`}</div><button data-a="Back">Back</button></aside>`
}
