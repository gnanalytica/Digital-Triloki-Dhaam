/** Decorative teaching materials, never a substitute for the course title. */
export function LessonArtwork({ subject }: { subject: string }) {
  return <div className={`lesson-art lesson-art-${subject}`} aria-hidden="true">
    <svg viewBox="0 0 280 140" fill="none">
      <circle className="lesson-art-orbit" cx="140" cy="72" r="58" />
      <path className="lesson-art-ground" d="M38 118h204" />
      {subject === 'hindi' ? <>
        <rect x="75" y="30" width="130" height="84" rx="8" className="lesson-art-paper" />
        <path d="M88 96h104M88 103h66" className="lesson-art-rule" />
        <text x="110" y="79" className="lesson-art-letter">अ</text><text x="162" y="79" className="lesson-art-letter lesson-art-letter-small">आ</text>
        <path className="lesson-art-pencil" d="m192 86 31-53 9 5-31 53-12 9zM218 42l9 5" />
      </> : subject === 'harmonium' ? <>
        <path d="m67 65 21-27h114l17 27v45H67z" className="lesson-art-wood" />
        <path d="M67 65h152M86 44h102M83 51h102M79 58h102" className="lesson-art-rule" />
        <rect x="80" y="76" width="126" height="27" rx="2" className="lesson-art-paper" />
        {[98,116,134,152,170,188].map(x=><path key={x} d={`M${x} 76v27`} className="lesson-art-rule" />)}
        {[94,112,148,166,184].map((x,i)=><rect key={x} className={`lesson-art-key lesson-art-key-${i}`} x={x} y="76" width="7" height="16" rx="1" />)}
        <circle cx="93" cy="68" r="3" className="lesson-art-accent" /><circle cx="118" cy="68" r="3" className="lesson-art-accent" />
      </> : subject === 'dhol' ? <>
        <path d="M92 44c20-12 75-12 96 0v60c-21 12-76 12-96 0z" className="lesson-art-wood" />
        <ellipse cx="140" cy="44" rx="48" ry="13" className="lesson-art-paper" />
        <path d="m95 53 18 53 18-48 18 48 18-48 18 48M92 103c20 13 76 13 96 0" className="lesson-art-rule" />
        <path className="lesson-art-stick" d="m71 26 45 18m96-23-45 24" />
      </> : subject === 'kids-music' ? <>
        <path d="M74 54h124M74 66h124M74 78h124M74 90h124" className="lesson-art-rule" />
        <g className="lesson-art-notes"><path d="M110 91V39l59-9v50M110 51l59-9" className="lesson-art-melody" /><ellipse cx="101" cy="92" rx="12" ry="8" className="lesson-art-accent" /><ellipse cx="160" cy="81" rx="12" ry="8" className="lesson-art-accent" /></g>
        <circle cx="210" cy="38" r="5" className="lesson-art-accent" />
      </> : subject === 'yoga' ? <>
        <circle cx="140" cy="39" r="11" className="lesson-art-paper" />
        <path d="M140 53v35m0-24-25 16-18-10m43-6 25 16 18-10m-43 18-27 17-28-3c-9-1-8 12 0 12h110c8 0 9-13 0-12l-28 3z" className="lesson-art-melody" />
        <path d="M84 118h112" className="lesson-art-rule" />
      </> : <>
        <path d="M140 48c-20-15-47-17-74-10v67c27-7 54-5 74 9 20-14 47-16 74-9V38c-27-7-54-5-74 10z" className="lesson-art-paper" />
        <path d="M140 48v66M82 55c14-2 29-1 43 5M82 68c14-2 29-1 43 5M82 81c14-2 29-1 43 5M155 60c14-6 29-7 43-5M155 73c14-6 29-7 43-5M155 86c14-6 29-7 43-5" className="lesson-art-rule" />
        <path className="lesson-art-bookmark" d="M174 35v37l8-6 8 4V34" />
      </>}
    </svg>
  </div>;
}
