// Decorative vector artwork. Coordinates stay independent of the form's RTL layout.
export function Artwork() {
  return (
    <aside className="artwork" aria-hidden="true" dir="rtl">
      <svg className="scene" viewBox="0 0 540 445" fill="none" stroke="#24193e"
        strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <path id="spark" d="M0 -24Q3 -3 20 0Q3 3 0 24Q-3 3 -20 0Q-3 -3 0 -24Z" />
          <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.3" fill="#271947" stroke="none" />
          </pattern>
        </defs>
        <circle cx="273" cy="218" r="179" fill="#d9ceff" stroke="none"/>
        <path d="M85 296C-36 211 106 119 97 192C91 236 15 137 143 78"
          strokeDasharray="7 9" strokeWidth="2.6"/>
        <ellipse cx="272" cy="379" rx="208" ry="19" fill="#251a40" stroke="none"/>
        <g transform="rotate(-8 230 244)">
          <path d="M149 151C147 7 266 6 267 135" strokeWidth="16"/>
          <path d="M149 151C147 7 266 6 267 135" strokeWidth="8" stroke="#fff9ef"/>
          <path d="M87 349L133 117L325 134L359 361L134 375Z" fill="#cf432b"/>
          <path d="M133 117L175 131L369 134L325 115Z" fill="#ffb092"/>
          <path d="M87 349L131 325L134 375Z" fill="#f67242"/>
          <path d="M131 325L147 164" strokeWidth="3"/>
          <path d="M134 375L175 131L369 134L384 372Z" fill="#ff703d"/>
          <path d="M147 362L185 143L355 146" stroke="#ff956a" strokeWidth="6"/>
          <path d="M153 369L365 366L366 351L159 351Z" fill="url(#dots)" stroke="none"/>
          <circle cx="219" cy="161" r="9" fill="#24193e"/>
          <circle cx="322" cy="161" r="9" fill="#24193e"/>
          <path d="M219 161C219 19 322 24 322 161" strokeWidth="16"/>
          <path d="M219 161C219 19 322 24 322 161" strokeWidth="8" stroke="#fff9ef"/>
          <g transform="translate(252 255) rotate(-7)">
            <path fill="#ffda53" d="M-19-44C-18-76 20-76 20-44C44-64 69-32 43-14C78-11 73 28 43 25C60 53 25 73 13 44C7 78-34 68-26 39C-53 59-76 21-44 9C-78-3-58-42-32-26Q-33-43-19-44Z"/>
            <ellipse cx="-11" cy="-11" rx="3" ry="9" fill="#24193e" />
            <ellipse cx="11" cy="-11" rx="3" ry="9" fill="#24193e" />
            <path d="M-24 6Q0 41 24 6M-28 9L-20 3M20 3L28 9"/>
          </g>
        </g>
        <g transform="rotate(7 387 296)">
          <path d="M310 237L372 199L492 222L432 264Z" fill="#ffebc3" />
          <path d="M310 237L432 264L434 386L308 358Z" fill="#ffda91"/>
          <path d="M432 264L492 222L493 340L434 386Z" fill="#e5a76a"/>
          <path d="M354 247L415 207L444 213L383 253V296L375 290L368 293L361 287L354 289Z" fill="#7952ed" strokeWidth="3.5"/>
          <path d="M460 246L460 364L486 342L486 231Z" fill="url(#dots)" stroke="none"/>
          <path d="M325 311L378 323V351L325 338Z" fill="#fffaf0" strokeWidth="2.8"/>
          <path d="M331 317V334M336 319V335M345 320V337M350 322V338M359 324V340M369 326V342" strokeWidth="2.5"/>
          <path d="M340 319V336M364 325V341" strokeWidth="4.5"/>
          <path d="M394 354L416 359M400 347V330M397 334L400 329L404 336M412 350V333M409 337L412 332L416 339" strokeWidth="3"/>
        </g>
        <g transform="translate(410 105) rotate(12)">
          <path d="M-36-38H35Q54-38 54-19V20Q54 39 35 39H10L-12 62V39H-36Q-55 39-55 20V-19Q-55-38-36-38Z" fill="#24193e" transform="translate(4 5)"/>
          <path d="M-36-38H35Q54-38 54-19V20Q54 39 35 39H10L-12 62V39H-36Q-55 39-55 20V-19Q-55-38-36-38Z" fill="#fffdf8"/>
          <path d="M0 21C-49-6-18-36 0-14C18-36 49-6 0 21Z" fill="#ff7345" strokeWidth="3.5"/>
        </g>
        <path d="M454 54L464 35M471 67L491 54M480 85L499 83" />
        <use href="#spark" fill="#ffdc55" transform="translate(115 92) scale(1.1)" />
        <use href="#spark" fill="#fffaf1" transform="translate(467 180) scale(.75)" />
        <use href="#spark" fill="#ffdc55" transform="translate(59 329) scale(.86)" />
        <circle cx="342" cy="41" r="5" fill="#24193e" stroke="none"/>
        <circle cx="98" cy="244" r="6" fill="#fff" strokeWidth="3"/>
        <circle cx="506" cy="293" r="5" fill="#24193e" stroke="none"/>
      </svg>
      <div className="caption">
        <h2>هر سلیقه‌ای، یک <span>ویترین
          <svg viewBox="0 0 130 15" preserveAspectRatio="none">
            <path d="M4 12Q50 -2 126 6" stroke="#ff713e" strokeWidth="6" strokeLinecap="round" fill="none" />
          </svg>
        </span></h2>
        <p>از فروشگاه‌های مختلف، با یک سبد خرید.</p>
      </div>
    </aside>
  )
}
