export const head = `<g stroke="#823e28" stroke-linejoin="round" stroke-width="4">
<path fill="#ff812e" d="M23 64Q6 6 19 4Q28 2 62 25Q82 18 100 25Q134 1 143 5Q151 19 137 64L151 86Q134 118 80 124Q26 118 9 86Z"/>
<path fill="#673044" stroke="none" d="M28 42L24 17 47 31M132 42L136 17 113 31"/>
<path fill="#fff4d7" stroke="none" d="M13 86Q50 68 80 92Q110 68 147 86Q132 116 80 122Q34 117 13 86"/>
<g fill="#17283e" stroke="none"><g class="blink"><ellipse cx="48" cy="65" rx="8.5" ry="11"/><ellipse cx="112" cy="65" rx="8.5" ry="11"/><circle cx="45" cy="61" r="3" fill="white"/><circle cx="109" cy="61" r="3" fill="white"/></g>
<path d="M68 86Q80 80 92 86Q89 97 80 97Q71 97 68 86"/></g>
<path d="M68 100Q80 112 92 100" fill="none" stroke="#492338" stroke-linecap="round"/>
<path d="M39 42Q47 36 53 40M121 42Q113 36 107 40" fill="none" stroke-linecap="round"/>
</g>`;
export const fox = `<svg viewBox="0 0 160 130" aria-hidden="true">${head}</svg>`;
export const flight = `<svg viewBox="0 0 520 468">
<defs><clipPath id="envelope"><path d="M196 258C28 124 149 12 258 12S487 126 320 258Z"/></clipPath></defs>
<g class="float">
<path d="M202 230L184 371M315 230L331 371" fill="none" stroke="#62394a" stroke-width="7"/>
<g clip-path="url(#envelope)">
<path fill="#de4156" d="M68 0h390v265H68z"/>
<path fill="#ffbf37" d="M258 11C134 15 113 149 212 262H304C405 148 384 16 258 11"/>
<path fill="#ff6653" d="M258 11Q142 36 229 262H287Q373 36 258 11"/>
<path fill="#fff2bf" d="M258 11Q213 45 245 262H271Q302 45 258 11"/>
<path d="M98 131Q151 224 190 164Q257 231 326 164Q373 223 430 120" fill="none" stroke="#fff5d4" stroke-width="6"/>
<circle cx="258" cy="105" r="51" fill="#fff6d9" stroke="#8f3936" stroke-width="5"/><text x="258" y="130" text-anchor="middle" font-size="79" fill="#1a6268">3</text></g>
<path d="M196 248h124l-7 22H203z" fill="#803343"/>
<path d="M204 390Q190 319 257 317Q320 319 316 390" fill="#18878d"/>
<path d="M204 370Q171 367 157 337" stroke="#ff7928" stroke-width="23" fill="none" stroke-linecap="round"/>
<g transform="translate(177 237) rotate(-7 80 69)">${head}</g>
<path d="M175 371h166l-18 80H193z" fill="#db8243" stroke="#804029" stroke-width="5" />
<path d="M180 394h155M186 420h144M226 380l6 69M291 380l-7 69" fill="none" stroke="#b4582e" stroke-width="5"/>
<rect x="165" y="361" width="186" height="25" rx="12" fill="#ffc25f" stroke="#804029" stroke-width="4"/>
<ellipse cx="304" cy="366" rx="18" ry="15" fill="#ff8a35" stroke="#99432c" stroke-width="4"/>
<path d="M259 378l10 18 20 4-15 15 3 20-18-9-19 9 4-20-16-15 21-4z" fill="#ffe364" stroke="#984622" stroke-width="3"/>
</g>
${['+', '÷', '×', '−'].map((s, i) => `<g transform="translate(${[82, 433, 67, 449][i]} ${[122, 217, 288, 77][i]}) rotate(${[14, 10, -16, -14][i]})"><rect x="-31" y="-31" width="62" height="62" rx="18" fill="${['#087c73', '#664cc6', '#1b76bd', '#bc4351'][i]}"/><text text-anchor="middle" y="18" fill="white" font-size="55">${s}</text></g>`).join('')}</svg>`;
export const scenery = `<svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice">
<g fill="var(--cloud)"><path id="mist" d="M-30 200q0-40 40-40a70 70 0 0 1 140 0q50 0 50 40Z"/><use href="#mist" transform="translate(550 -50) scale(.7)"/><use href="#mist" transform="translate(1260 37) scale(1.25)"/></g>
<path fill="var(--far)" d="M0 429Q120 290 400 450T895 417T1440 322V640H0Z"/>
<path fill="var(--hill)" d="M0 390Q224 351 587 466Q930 566 1440 370V640H0Z"/>
<path fill="var(--near)" d="M0 450Q450 544 890 424Q1210 343 1440 455V640H0Z"/>
<g id="fir"><path d="M84 442v50" stroke="#804c36" stroke-width="11"/><path d="M84 328l-47 84h21l-32 50h116l-32-50h21Z" fill="#167567"/><path d="M84 328v134H26l32-50H37Z" fill="#238b74"/></g>
<use href="#fir" transform="translate(1290 -20)"/><use href="#fir" transform="translate(1220 93) scale(.77)"/><use href="#fir" transform="translate(114 165) scale(.67)"/></svg>`;
