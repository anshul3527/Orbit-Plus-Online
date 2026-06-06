// Realistic classroom scene illustrations — photo-style SVGs
// Warm, human, scene-based — designed to feel like real photos

// 1. Teacher at whiteboard, students at desks listening
export function ClassroomTeachingScene() {
  return (
    <svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      {/* Room background */}
      <rect width="560" height="400" fill="#f5f0eb"/>
      {/* Ceiling */}
      <rect width="560" height="18" fill="#e8e0d5"/>
      {/* Back wall */}
      <rect x="0" y="18" width="560" height="220" fill="#ede8e0"/>
      {/* Floor */}
      <rect x="0" y="238" width="560" height="162" fill="#d4c9b8"/>
      {/* Floor tiles */}
      {[0,1,2,3,4,5,6].map(i=><line key={i} x1={0} y1={238+i*23} x2={560} y2={238+i*23} stroke="#c8bfaf" strokeWidth="0.8"/>)}
      {[0,1,2,3,4,5,6,7,8].map(i=><line key={i} x1={i*70} y1={238} x2={i*70} y2={400} stroke="#c8bfaf" strokeWidth="0.8"/>)}
      {/* Window left */}
      <rect x="12" y="30" width="72" height="100" rx="2" fill="#b8d4e8" stroke="#a0b8cc" strokeWidth="2"/>
      <rect x="12" y="30" width="72" height="100" rx="2" fill="none" stroke="#8ca8bc" strokeWidth="1"/>
      <line x1="48" y1="30" x2="48" y2="130" stroke="#8ca8bc" strokeWidth="1"/>
      <line x1="12" y1="80" x2="84" y2="80" stroke="#8ca8bc" strokeWidth="1"/>
      {/* Light from window */}
      <polygon points="84,30 160,18 160,130 84,130" fill="#f8f4ef" opacity="0.3"/>
      {/* Curtain */}
      <rect x="8" y="26" width="18" height="110" rx="4" fill="#9b8fa0" opacity="0.7"/>
      <path d="M8 26 Q17 50 8 74 Q17 98 8 136" fill="none" stroke="#7a6e80" strokeWidth="1"/>
      {/* AC unit top right */}
      <rect x="430" y="22" width="120" height="28" rx="3" fill="#d0ccc8" stroke="#b8b4b0" strokeWidth="1"/>
      <rect x="438" y="26" width="104" height="4" rx="1" fill="#b8b4b0"/>
      {[0,1,2,3,4].map(i=><rect key={i} x={438+i*22} y={32} width={18} height="10" rx="1" fill="#c8c4c0"/>)}

      {/* Whiteboard */}
      <rect x="90" y="25" width="350" height="155" rx="3" fill="#f8f8f6" stroke="#c8c0b8" strokeWidth="2.5"/>
      <rect x="90" y="25" width="350" height="8" rx="3" fill="#9090a0"/>
      {/* Board tray */}
      <rect x="90" y="174" width="350" height="7" rx="2" fill="#b0a8a0"/>
      {/* Chalk/marker tray items */}
      <rect x="100" y="175" width="18" height="5" rx="1" fill="#1a5276"/>
      <rect x="122" y="175" width="14" height="5" rx="1" fill="#922b21"/>
      <rect x="140" y="175" width="14" height="5" rx="1" fill="#1d6a3c"/>

      {/* Physics content on board */}
      <text x="265" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1a2a6c" fontFamily="sans-serif">Newton's Laws of Motion — Chapter 5</text>
      <line x1="102" y1="57" x2="428" y2="57" stroke="#c0bfbd" strokeWidth="0.5"/>
      <text x="110" y="75" fontSize="10" fill="#1a2a6c" fontFamily="serif">1st Law:  An object remains at rest unless acted upon by a net force</text>
      <text x="110" y="95" fontSize="10" fill="#1a2a6c" fontFamily="serif">2nd Law:  F = ma  (Force = mass × acceleration)</text>
      <text x="110" y="115" fontSize="10" fill="#1a2a6c" fontFamily="serif">3rd Law:  For every action → equal &amp; opposite reaction</text>
      {/* Diagram */}
      <rect x="290" y="122" width="36" height="24" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5"/>
      <text x="308" y="138" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontFamily="sans-serif">m=5kg</text>
      <line x1="326" y1="134" x2="358" y2="134" stroke="#dc2626" strokeWidth="2"/>
      <polygon points="358,130 366,134 358,138" fill="#dc2626"/>
      <text x="362" y="128" fontSize="8" fill="#dc2626" fontFamily="sans-serif">F=20N</text>
      <line x1="308" y1="146" x2="308" y2="162" stroke="#16a34a" strokeWidth="1.5"/>
      <text x="316" y="160" fontSize="8" fill="#16a34a" fontFamily="sans-serif">mg</text>
      <line x1="308" y1="122" x2="308" y2="108" stroke="#7c3aed" strokeWidth="1.5"/>
      <text x="316" y="106" fontSize="8" fill="#7c3aed" fontFamily="sans-serif">N</text>
      <text x="115" y="162" fontSize="9" fill="#475569" fontFamily="sans-serif">a = F_net / m = (20−0) / 5 = 4 m/s²</text>

      {/* Teacher — standing left of board */}
      {/* Body */}
      <rect x="58" y="152" width="30" height="68" rx="8" fill="#2c3e7a"/>
      {/* Head */}
      <circle cx="73" cy="142" r="17" fill="#c68642"/>
      {/* Hair */}
      <ellipse cx="73" cy="129" rx="17" ry="8" fill="#2c2016"/>
      {/* Face features */}
      <ellipse cx="68" cy="142" rx="3" ry="3.5" fill="#a06830" opacity="0.5"/>
      <ellipse cx="78" cy="142" rx="3" ry="3.5" fill="#a06830" opacity="0.5"/>
      <path d="M68 150 Q73 154 78 150" fill="none" stroke="#8b5a2b" strokeWidth="1.2"/>
      {/* Right arm raised pointing at board */}
      <line x1="88" y1="165" x2="108" y2="150" stroke="#c68642" strokeWidth="7" strokeLinecap="round"/>
      {/* Marker in hand */}
      <rect x="106" y="147" width="14" height="4" rx="2" fill="#1a5276" transform="rotate(-20,106,147)"/>
      {/* Left arm */}
      <line x1="58" y1="168" x2="46" y2="182" stroke="#2c3e7a" strokeWidth="7" strokeLinecap="round"/>
      {/* Legs */}
      <line x1="66" y1="220" x2="62" y2="248" stroke="#1a252f" strokeWidth="8" strokeLinecap="round"/>
      <line x1="80" y1="220" x2="84" y2="248" stroke="#1a252f" strokeWidth="8" strokeLinecap="round"/>
      {/* Shoes */}
      <ellipse cx="61" cy="251" rx="8" ry="4" fill="#111"/>
      <ellipse cx="85" cy="251" rx="8" ry="4" fill="#111"/>
      {/* Collar/shirt details */}
      <path d="M65 152 L73 162 L81 152" fill="none" stroke="white" strokeWidth="1.5"/>

      {/* Student desks — row 1 */}
      {/* Desk 1 */}
      <rect x="150" y="248" width="80" height="44" rx="3" fill="#c4a882" stroke="#a89060" strokeWidth="1.5"/>
      <rect x="152" y="250" width="76" height="40" rx="2" fill="#d4b892" opacity="0.4"/>
      {/* Notebook on desk */}
      <rect x="158" y="253" width="48" height="36" rx="2" fill="#fefefe" stroke="#d0c8b8" strokeWidth="1"/>
      <line x1="164" y1="260" x2="200" y2="260" stroke="#e2ddd8" strokeWidth="0.8"/>
      <line x1="164" y1="267" x2="200" y2="267" stroke="#e2ddd8" strokeWidth="0.8"/>
      <line x1="164" y1="274" x2="200" y2="274" stroke="#e2ddd8" strokeWidth="0.8"/>
      <text x="167" y="264" fontSize="6" fill="#1a2a6c" fontFamily="serif">F = ma</text>
      <text x="167" y="271" fontSize="6" fill="#333" fontFamily="serif">a = 4 m/s²</text>
      {/* Pen */}
      <line x1="210" y1="254" x2="222" y2="284" stroke="#2c3e50" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Desk legs */}
      <line x1="156" y1="292" x2="152" y2="318" stroke="#a89060" strokeWidth="3"/>
      <line x1="224" y1="292" x2="228" y2="318" stroke="#a89060" strokeWidth="3"/>
      {/* Student 1 — girl, blue striped top */}
      <circle cx="190" cy="238" r="14" fill="#d4956a"/>
      <ellipse cx="190" cy="226" rx="14" ry="7" fill="#1a1008"/>
      <path d="M176 234 Q178 248 185 252" fill="none" stroke="#1a1008" strokeWidth="3"/>
      <path d="M204 234 Q202 248 195 252" fill="none" stroke="#1a1008" strokeWidth="3"/>
      <rect x="178" y="250" width="24" height="30" rx="5" fill="#2e6da4"/>
      <line x1="178" y1="258" x2="202" y2="258" stroke="#5a90c0" strokeWidth="1.2"/>
      <line x1="178" y1="265" x2="202" y2="265" stroke="#5a90c0" strokeWidth="1.2"/>
      {/* Student 1 arm writing */}
      <line x1="178" y1="262" x2="162" y2="272" stroke="#d4956a" strokeWidth="5" strokeLinecap="round"/>

      {/* Desk 2 */}
      <rect x="260" y="248" width="80" height="44" rx="3" fill="#c4a882" stroke="#a89060" strokeWidth="1.5"/>
      <rect x="268" y="253" width="48" height="36" rx="2" fill="#fef9f0" stroke="#d0c8b8" strokeWidth="1"/>
      <line x1="274" y1="260" x2="310" y2="260" stroke="#e2ddd8" strokeWidth="0.8"/>
      <line x1="274" y1="267" x2="310" y2="267" stroke="#e2ddd8" strokeWidth="0.8"/>
      <text x="276" y="264" fontSize="6" fill="#1a2a6c" fontFamily="serif">Newton III</text>
      <line x1="266" y1="292" x2="262" y2="318" stroke="#a89060" strokeWidth="3"/>
      <line x1="334" y1="292" x2="338" y2="318" stroke="#a89060" strokeWidth="3"/>
      {/* Student 2 — boy, yellow tshirt */}
      <circle cx="300" cy="238" r="14" fill="#c8874a"/>
      <ellipse cx="300" cy="225" rx="14" ry="7" fill="#2a1a08"/>
      <rect x="288" y="250" width="24" height="30" rx="5" fill="#d4a020"/>
      {/* Looking at board — leaning slightly */}
      <line x1="300" y1="258" x2="286" y2="264" stroke="#c8874a" strokeWidth="5" strokeLinecap="round"/>
      <line x1="300" y1="258" x2="314" y2="268" stroke="#c8874a" strokeWidth="5" strokeLinecap="round"/>

      {/* Desk 3 */}
      <rect x="380" y="248" width="80" height="44" rx="3" fill="#c4a882" stroke="#a89060" strokeWidth="1.5"/>
      <rect x="388" y="253" width="52" height="36" rx="2" fill="#fefefe" stroke="#d0c8b8" strokeWidth="1"/>
      <line x1="376" y1="292" x2="372" y2="318" stroke="#a89060" strokeWidth="3"/>
      <line x1="454" y1="292" x2="458" y2="318" stroke="#a89060" strokeWidth="3"/>
      {/* Student 3 — green t-shirt */}
      <circle cx="420" cy="238" r="14" fill="#b87040"/>
      <ellipse cx="420" cy="225" rx="14" ry="7" fill="#1a1008"/>
      <rect x="408" y="250" width="24" height="30" rx="5" fill="#2d7a3a"/>
      <line x1="408" y1="262" x2="392" y2="270" stroke="#b87040" strokeWidth="5" strokeLinecap="round"/>

      {/* Desk 4 */}
      <rect x="480" y="248" width="72" height="44" rx="3" fill="#c4a882" stroke="#a89060" strokeWidth="1.5"/>
      <rect x="488" y="253" width="46" height="36" rx="2" fill="#fefefe" stroke="#d0c8b8" strokeWidth="1"/>
      <line x1="476" y1="292" x2="472" y2="318" stroke="#a89060" strokeWidth="3"/>
      <line x1="546" y1="292" x2="550" y2="318" stroke="#a89060" strokeWidth="3"/>
      {/* Student 4 — white shirt, glasses */}
      <circle cx="514" cy="238" r="14" fill="#c89060"/>
      <ellipse cx="514" cy="225" rx="13" ry="7" fill="#111"/>
      {/* Glasses */}
      <rect x="506" y="234" width="8" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.2"/>
      <rect x="516" y="234" width="8" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.2"/>
      <line x1="514" y1="237" x2="516" y2="237" stroke="#333" strokeWidth="1"/>
      <rect x="502" y="250" width="24" height="30" rx="5" fill="#eee"/>

      {/* Row 2 desks — partially visible at bottom */}
      <rect x="180" y="330" width="72" height="36" rx="3" fill="#b89870" stroke="#9a7c50" strokeWidth="1.5"/>
      <rect x="310" y="330" width="72" height="36" rx="3" fill="#b89870" stroke="#9a7c50" strokeWidth="1.5"/>
      <rect x="440" y="330" width="72" height="36" rx="3" fill="#b89870" stroke="#9a7c50" strokeWidth="1.5"/>
      {/* Partial student heads row 2 */}
      <circle cx="216" cy="324" r="12" fill="#d0905a"/>
      <ellipse cx="216" cy="314" rx="12" ry="6" fill="#1a1008"/>
      <circle cx="346" cy="324" r="12" fill="#b87048"/>
      <ellipse cx="346" cy="314" rx="12" ry="6" fill="#2a1808"/>
      <circle cx="476" cy="324" r="12" fill="#c0886a"/>
      <ellipse cx="476" cy="314" rx="12" ry="6" fill="#1a1008"/>

      {/* Orbit Plus branding strip top right */}
      <rect x="430" y="26" width="0" height="0"/>
    </svg>
  )
}

// 2. Students huddled around notes — group study / doubt session
export function StudentGroupDiscussionScene() {
  return (
    <svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      {/* Room */}
      <rect width="560" height="400" fill="#f2ede6"/>
      <rect x="0" y="0" width="560" height="180" fill="#ece6de"/>
      <rect x="0" y="180" width="560" height="220" fill="#d8cfc2"/>
      {/* Floor lines */}
      {[0,1,2,3,4].map(i=><line key={i} x1={0} y1={180+i*44} x2={560} y2={180+i*44} stroke="#ccc5b8" strokeWidth="0.8"/>)}

      {/* Whiteboard in back with equations */}
      <rect x="40" y="18" width="480" height="130" rx="3" fill="#f8f8f6" stroke="#c8c0b8" strokeWidth="2"/>
      <rect x="40" y="18" width="480" height="8" rx="3" fill="#8888a0"/>
      <rect x="40" y="141" width="480" height="7" rx="2" fill="#b0a8a0"/>
      <text x="280" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1a2a6c" fontFamily="sans-serif">Electrostatics — Coulomb's Law &amp; Electric Field</text>
      <text x="58" y="62" fontSize="9.5" fill="#1a2a6c" fontFamily="serif">F = k·q₁q₂/r²     k = 9×10⁹ N·m²/C²</text>
      <text x="58" y="80" fontSize="9.5" fill="#1a2a6c" fontFamily="serif">E = F/q = kq/r²    (Electric field is a vector)</text>
      <text x="58" y="98" fontSize="9.5" fill="#1a2a6c" fontFamily="serif">V = kq/r           (Electric potential is scalar)</text>
      {/* Field lines diagram right side */}
      <circle cx="440" cy="100" r="10" fill="#fbbf24"/>
      <text x="440" y="104" textAnchor="middle" fontSize="8" fill="#1a1a00" fontFamily="sans-serif">+q</text>
      {[0,45,90,135,180,225,270,315].map((a,i)=>{
        const rad=a*Math.PI/180
        return <line key={i} x1={440+14*Math.cos(rad)} y1={100+14*Math.sin(rad)} x2={440+30*Math.cos(rad)} y2={100+30*Math.sin(rad)} stroke="#2563eb" strokeWidth="1.2"/>
      })}
      <text x="280" y="126" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="sans-serif">Doubt session: "Why does E = 0 inside a conductor?"</text>

      {/* Central round table */}
      <ellipse cx="280" cy="292" rx="160" ry="60" fill="#b89868" stroke="#9a7c50" strokeWidth="2"/>
      <ellipse cx="280" cy="292" rx="154" ry="54" fill="#c8a878" opacity="0.5"/>
      {/* Papers on table */}
      <rect x="210" y="270" width="55" height="40" rx="2" fill="white" stroke="#ddd" strokeWidth="1" transform="rotate(-8,210,270)"/>
      <text x="212" y="282" fontSize="6" fill="#1a2a6c" fontFamily="serif" transform="rotate(-8,212,282)">F = kq₁q₂/r²</text>
      <text x="212" y="292" fontSize="6" fill="#333" fontFamily="serif" transform="rotate(-8,212,292)">r = 0.5m, q = 2μC</text>
      <rect x="290" y="268" width="50" height="38" rx="2" fill="#fef9e7" stroke="#ddd" strokeWidth="1" transform="rotate(5,290,268)"/>
      <text x="292" y="280" fontSize="6" fill="#1a2a6c" fontFamily="serif" transform="rotate(5,292,280)">E = kq/r²</text>
      {/* Book open */}
      <rect x="248" y="285" width="36" height="28" rx="1" fill="#e8f4fd" stroke="#93c5fd" strokeWidth="1"/>
      <line x1="266" y1="285" x2="266" y2="313" stroke="#3b82f6" strokeWidth="1"/>
      {/* Pencils */}
      <line x1="330" y1="280" x2="350" y2="305" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round"/>
      <polygon points="330,280 327,272 335,276" fill="#333"/>

      {/* Student 1 — left, leaning in, yellow tee */}
      <circle cx="130" cy="270" r="18" fill="#c8874a"/>
      <ellipse cx="130" cy="255" rx="18" ry="9" fill="#111"/>
      <rect x="115" y="286" width="30" height="40" rx="6" fill="#d4a020"/>
      <line x1="142" y1="295" x2="168" y2="285" stroke="#c8874a" strokeWidth="6" strokeLinecap="round"/>
      <line x1="118" y1="298" x2="106" y2="312" stroke="#c8874a" strokeWidth="6" strokeLinecap="round"/>

      {/* Student 2 — left-centre, blue shirt, pointing at paper */}
      <circle cx="210" cy="248" r="17" fill="#b87040"/>
      <ellipse cx="210" cy="234" rx="17" ry="8" fill="#2a1808"/>
      <rect x="196" y="264" width="28" height="38" rx="6" fill="#2e6da4"/>
      <line x1="196" y1="274" x2="178" y2="280" stroke="#b87040" strokeWidth="5" strokeLinecap="round"/>
      <line x1="214" y1="278" x2="228" y2="272" stroke="#b87040" strokeWidth="5" strokeLinecap="round"/>

      {/* Student 3 — centre-right, glasses, green hoodie */}
      <circle cx="350" cy="248" r="17" fill="#c89060"/>
      <ellipse cx="350" cy="235" rx="17" ry="8" fill="#111"/>
      {/* Glasses */}
      <rect x="341" y="245" width="8" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.2"/>
      <rect x="351" y="245" width="8" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.2"/>
      <line x1="349" y1="248" x2="351" y2="248" stroke="#333" strokeWidth="1"/>
      <rect x="336" y="264" width="28" height="38" rx="6" fill="#2d7a3a"/>
      <line x1="336" y1="274" x2="320" y2="278" stroke="#c89060" strokeWidth="5" strokeLinecap="round"/>
      <line x1="355" y1="276" x2="368" y2="268" stroke="#c89060" strokeWidth="5" strokeLinecap="round"/>

      {/* Student 4 — right, white shirt */}
      <circle cx="430" cy="270" r="18" fill="#d4956a"/>
      <ellipse cx="430" cy="256" rx="17" ry="8" fill="#1a1008"/>
      <rect x="416" y="286" width="28" height="40" rx="6" fill="#f8f8f8" stroke="#ddd" strokeWidth="1"/>
      <line x1="416" y1="296" x2="400" y2="285" stroke="#d4956a" strokeWidth="6" strokeLinecap="round"/>
      <line x1="435" y1="298" x2="448" y2="288" stroke="#d4956a" strokeWidth="6" strokeLinecap="round"/>

      {/* Bottom: bags / backpacks on floor */}
      <ellipse cx="108" cy="360" rx="22" ry="16" fill="#1a3a6c" opacity="0.8"/>
      <ellipse cx="452" cy="355" rx="20" ry="15" fill="#6a2a1a" opacity="0.7"/>

      {/* Speech bubble from student 2 */}
      <rect x="168" y="196" width="145" height="28" rx="10" fill="white" stroke="#cbd5e1" strokeWidth="1"/>
      <polygon points="210,224 202,236 218,224" fill="white" stroke="#cbd5e1" strokeWidth="1"/>
      <text x="240" y="215" textAnchor="middle" fontSize="9" fill="#1e3a8a" fontFamily="sans-serif">"Why is E zero inside??"</text>
    </svg>
  )
}

// 3. Mentor one-on-one — student and teacher, notebook open
export function MentorStudentScene() {
  return (
    <svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <rect width="560" height="400" fill="#f0ece4"/>
      {/* Wall */}
      <rect x="0" y="0" width="560" height="195" fill="#e8e2d8"/>
      {/* Floor */}
      <rect x="0" y="195" width="560" height="205" fill="#d0c8b8"/>
      {[0,1,2,3].map(i=><line key={i} x1={0} y1={195+i*50} x2={560} y2={195+i*50} stroke="#c4bcac" strokeWidth="1"/>)}

      {/* Window on back wall */}
      <rect x="360" y="22" width="160" height="130" rx="3" fill="#c8e0f4" stroke="#a0b8cc" strokeWidth="2"/>
      <line x1="440" y1="22" x2="440" y2="152" stroke="#a0b8cc" strokeWidth="1.5"/>
      <line x1="360" y1="87" x2="520" y2="87" stroke="#a0b8cc" strokeWidth="1.5"/>
      {/* Window light on floor */}
      <polygon points="360,152 520,152 540,400 340,400" fill="#f8f4ee" opacity="0.15"/>

      {/* Bookshelf on wall */}
      <rect x="20" y="28" width="80" height="140" rx="2" fill="#8b6348" stroke="#6b4328" strokeWidth="1.5"/>
      {[0,1,2,3,4].map(i=><rect key={i} x={20} y={28+i*26} width={80} height={2} fill="#6b4328"/>)}
      {/* Books on shelves */}
      {[
        {x:24,h:22,c:"#1a3a6c"},{x:34,h:20,c:"#6a1a1a"},{x:43,h:22,c:"#1a5a2a"},
        {x:52,h:20,c:"#5a1a6a"},{x:61,h:22,c:"#1a3a6c"},{x:70,h:20,c:"#6a4a1a"},
        {x:79,h:22,c:"#1a1a5a"},{x:88,h:20,c:"#4a1a1a"},
      ].map((b,i)=><rect key={i} x={b.x} y={30} width={8} height={b.h} rx="1" fill={b.c}/>)}
      {[
        {x:24,h:22,c:"#2a5a8a"},{x:34,h:20,c:"#8a3a2a"},{x:43,h:22,c:"#2a7a3a"},
        {x:52,h:18,c:"#7a2a8a"},{x:62,h:22,c:"#2a4a8a"},{x:72,h:20,c:"#8a6a2a"},
        {x:82,h:22,c:"#3a3a8a"},{x:91,h:18,c:"#6a2a2a"},
      ].map((b,i)=><rect key={i} x={b.x} y={57} width={7} height={b.h} rx="1" fill={b.c}/>)}

      {/* Desk — wide, conference style */}
      <rect x="80" y="218" width="400" height="50" rx="4" fill="#a8825a" stroke="#886038" strokeWidth="2"/>
      <rect x="82" y="220" width="396" height="46" rx="3" fill="#b89068" opacity="0.4"/>
      {/* Desk surface items */}
      {/* Notebook open */}
      <rect x="145" y="222" width="80" height="60" rx="2" fill="white" stroke="#d0c8b8" strokeWidth="1"/>
      <line x1="185" y1="222" x2="185" y2="282" stroke="#c0b8a8" strokeWidth="0.8"/>
      {[0,1,2,3,4,5].map(i=><line key={i} x1={150} y1={230+i*8} x2={183} y2={230+i*8} stroke="#e8e0d0" strokeWidth="0.8"/>)}
      {[0,1,2,3,4,5].map(i=><line key={i} x1={187} y1={230+i*8} x2={220} y2={230+i*8} stroke="#e8e0d0" strokeWidth="0.8"/>)}
      <text x="153" y="236" fontSize="6" fill="#1a2a6c" fontFamily="serif">v = u + at</text>
      <text x="153" y="244" fontSize="6" fill="#1a2a6c" fontFamily="serif">s = ut + ½at²</text>
      <text x="153" y="252" fontSize="6" fill="#333" fontFamily="serif">u=0, a=10, t=3</text>
      <text x="190" y="236" fontSize="6" fill="#922b21" fontFamily="serif">v = 0 + 10×3</text>
      <text x="190" y="244" fontSize="6" fill="#922b21" fontFamily="serif">v = 30 m/s ✓</text>
      {/* Pen on notebook */}
      <line x1="225" y1="228" x2="240" y2="278" stroke="#1a3a6c" strokeWidth="3" strokeLinecap="round"/>
      <polygon points="225,228 221,220 229,222" fill="#333"/>
      {/* Textbook */}
      <rect x="310" y="220" width="56" height="72" rx="2" fill="#1a3a6c"/>
      <rect x="313" y="223" width="50" height="66" rx="1" fill="#2a5a9c"/>
      <text x="338" y="252" textAnchor="middle" fontSize="7" fill="white" fontFamily="sans-serif">H.C. Verma</text>
      <text x="338" y="263" textAnchor="middle" fontSize="6" fill="#93c5fd" fontFamily="sans-serif">Physics Vol.1</text>
      {/* Water bottle */}
      <rect x="378" y="208" width="18" height="52" rx="5" fill="#93c5fd" opacity="0.7" stroke="#60a5fa" strokeWidth="1"/>
      <rect x="381" y="206" width="12" height="6" rx="2" fill="#60a5fa" opacity="0.8"/>
      {/* Mug */}
      <rect x="90" y="222" width="28" height="30" rx="4" fill="#d4956a"/>
      <path d="M118 228 Q128 230 128 238 Q128 246 118 248" fill="none" stroke="#d4956a" strokeWidth="3"/>
      <text x="104" y="240" textAnchor="middle" fontSize="7" fill="white" fontFamily="sans-serif">☕</text>

      {/* Desk legs */}
      <line x1="100" y1="268" x2="96" y2="310" stroke="#886038" strokeWidth="5"/>
      <line x1="460" y1="268" x2="464" y2="310" stroke="#886038" strokeWidth="5"/>

      {/* TEACHER — left side, leaning slightly toward student */}
      {/* Chair */}
      <rect x="92" y="278" width="50" height="36" rx="4" fill="#4a4a5a"/>
      <rect x="106" y="260" width="24" height="60" rx="4" fill="#3a3a4a"/>
      {/* Teacher body */}
      <rect x="86" y="188" width="36" height="80" rx="8" fill="#f8f8f8" stroke="#e0e0e0" strokeWidth="1"/>
      {/* Shirt collar */}
      <path d="M100 188 L104 200 L108 188" fill="none" stroke="#d0d0d0" strokeWidth="1.5"/>
      {/* Head */}
      <circle cx="104" cy="175" r="20" fill="#c88850"/>
      {/* Hair */}
      <ellipse cx="104" cy="160" rx="20" ry="10" fill="#111"/>
      {/* Face */}
      <ellipse cx="97" cy="175" rx="3" ry="3.5" fill="#a06830" opacity="0.4"/>
      <ellipse cx="111" cy="175" rx="3" ry="3.5" fill="#a06830" opacity="0.4"/>
      <path d="M98 183 Q104 187 110 183" fill="none" stroke="#8b5a2b" strokeWidth="1.5"/>
      {/* Arms — right arm extended over notebook */}
      <line x1="122" y1="202" x2="158" y2="228" stroke="#c88850" strokeWidth="7" strokeLinecap="round"/>
      <line x1="86" y1="205" x2="74" y2="222" stroke="#f8f8f8" strokeWidth="7" strokeLinecap="round"/>
      {/* Pointing finger */}
      <line x1="158" y1="228" x2="168" y2="238" stroke="#c88850" strokeWidth="3" strokeLinecap="round"/>

      {/* STUDENT — right side, looking at notebook */}
      {/* Chair */}
      <rect x="370" y="278" width="50" height="36" rx="4" fill="#4a4a5a"/>
      <rect x="384" y="260" width="24" height="60" rx="4" fill="#3a3a4a"/>
      {/* Student body */}
      <rect x="368" y="192" width="32" height="76" rx="8" fill="#f59e0b"/>
      {/* Head */}
      <circle cx="384" cy="180" r="19" fill="#d49060"/>
      {/* Hair */}
      <ellipse cx="384" cy="165" rx="19" ry="9" fill="#2a1808"/>
      {/* Glasses */}
      <rect x="375" y="178" rx="2" width="7" height="5" fill="none" stroke="#333" strokeWidth="1.2"/>
      <rect x="384" y="178" rx="2" width="7" height="5" fill="none" stroke="#333" strokeWidth="1.2"/>
      <line x1="382" y1="181" x2="384" y2="181" stroke="#333" strokeWidth="1"/>
      {/* Arms — left arm on table taking notes */}
      <line x1="368" y1="206" x2="338" y2="235" stroke="#d49060" strokeWidth="6" strokeLinecap="round"/>
      <line x1="395" y1="206" x2="410" y2="222" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round"/>

      {/* Orbit Plus small watermark bottom */}
      <text x="470" y="390" fontSize="9" fill="#c4bcac" fontFamily="sans-serif" opacity="0.6">Orbit Plus</text>
    </svg>
  )
}

// 4. CTA Banner scene — students celebrating / motivated
export function CTAClassroomScene() {
  return (
    <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      {/* Photo-style warm classroom */}
      <rect width="560" height="340" fill="#f0ece2"/>
      <rect x="0" y="0" width="560" height="175" fill="#e8e2d5"/>
      <rect x="0" y="175" width="560" height="165" fill="#cec5b0"/>
      {/* Wall texture lines */}
      {[0,1,2].map(i=><line key={i} x1={0} y1={60+i*40} x2={560} y2={60+i*40} stroke="#ddd8ce" strokeWidth="0.5"/>)}

      {/* Whiteboard back */}
      <rect x="60" y="15" width="440" height="125" rx="3" fill="#f8f8f6" stroke="#c8c0b8" strokeWidth="2"/>
      <rect x="60" y="15" width="440" height="8" rx="3" fill="#9090a0"/>
      <rect x="60" y="134" width="440" height="7" rx="2" fill="#b0a8a0"/>
      {/* Board content */}
      <text x="280" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1a2a6c" fontFamily="sans-serif">🎯  JEE Advanced 2025 — Final Revision</text>
      <text x="80" y="60" fontSize="9.5" fill="#1a2a6c" fontFamily="serif">Important: Kinematics · Laws of Motion · Work-Energy · Momentum · Rotation</text>
      <text x="80" y="78" fontSize="9.5" fill="#922b21" fontFamily="serif">★ Most asked: Projectile Motion (8 Qs in last 5 years)</text>
      <text x="80" y="96" fontSize="9.5" fill="#1d6a3c" fontFamily="serif">★ Shubham Sir tip: Always draw FBD first — never skip this step</text>
      <text x="80" y="114" fontSize="9.5" fill="#1a2a6c" fontFamily="serif">Mock Test #9 — Sunday 10AM · Attempt all 3 sections</text>
      {/* Star decorations */}
      <text x="445" y="78" fontSize="18" fontFamily="sans-serif">⚡</text>

      {/* 4 students in a loose semi-group, looking engaged */}
      {/* Student 1 — leftmost, blue shirt, standing slightly */}
      <circle cx="110" cy="205" r="20" fill="#b87040"/>
      <ellipse cx="110" cy="190" rx="20" ry="10" fill="#1a0f08"/>
      <rect x="96" y="222" width="28" height="85" rx="7" fill="#2563eb"/>
      <line x1="96" y1="235" x2="76" y2="252" stroke="#b87040" strokeWidth="7" strokeLinecap="round"/>
      <line x1="120" y1="238" x2="134" y2="248" stroke="#b87040" strokeWidth="7" strokeLinecap="round"/>
      <line x1="104" y1="307" x2="100" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>
      <line x1="118" y1="307" x2="122" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>

      {/* Student 2 — second from left, yellow tshirt, arm on shoulder */}
      <circle cx="196" cy="200" r="20" fill="#d4956a"/>
      <ellipse cx="196" cy="185" rx="20" ry="10" fill="#1a1008"/>
      <rect x="182" y="218" width="28" height="90" rx="7" fill="#f59e0b"/>
      <line x1="210" y1="232" x2="228" y2="228" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round"/>
      <line x1="182" y1="232" x2="168" y2="245" stroke="#d4956a" strokeWidth="7" strokeLinecap="round"/>
      <line x1="190" y1="308" x2="186" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>
      <line x1="204" y1="308" x2="208" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>
      {/* Arm around student 1 */}
      <path d="M168 245 Q140 240 128 250" fill="none" stroke="#d4956a" strokeWidth="6" strokeLinecap="round"/>

      {/* Student 3 — centre, green hoodie, holding notebook */}
      <circle cx="290" cy="196" r="21" fill="#c8875a"/>
      <ellipse cx="290" cy="180" rx="21" ry="10" fill="#111"/>
      <rect x="276" y="215" width="30" height="92" rx="7" fill="#16a34a"/>
      {/* Notebook held up */}
      <rect x="308" y="205" width="40" height="52" rx="2" fill="white" stroke="#d0c8b8" strokeWidth="1.5"/>
      <line x1="308" y1="218" x2="348" y2="218" stroke="#e2ddd8" strokeWidth="0.8"/>
      <line x1="308" y1="228" x2="348" y2="228" stroke="#e2ddd8" strokeWidth="0.8"/>
      <text x="312" y="216" fontSize="6" fill="#922b21" fontFamily="serif">AIR 312!! 🎉</text>
      <text x="312" y="226" fontSize="6" fill="#1a2a6c" fontFamily="serif">JEE Adv 2025</text>
      <line x1="306" y1="215" x2="296" y2="228" stroke="#c8875a" strokeWidth="6" strokeLinecap="round"/>
      <line x1="276" y1="225" x2="262" y2="238" stroke="#c8875a" strokeWidth="6" strokeLinecap="round"/>
      <line x1="284" y1="307" x2="280" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>
      <line x1="298" y1="307" x2="302" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>

      {/* Student 4 — right, white shirt, glasses, smiling */}
      <circle cx="390" cy="200" r="20" fill="#c89060"/>
      <ellipse cx="390" cy="185" rx="20" ry="10" fill="#222"/>
      <rect x="376" y="218" width="28" height="90" rx="7" fill="#f8f8f8" stroke="#e0e0e0" strokeWidth="1"/>
      {/* Glasses */}
      <rect x="381" y="197" width="7" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.3"/>
      <rect x="390" y="197" width="7" height="6" rx="2" fill="none" stroke="#333" strokeWidth="1.3"/>
      <line x1="388" y1="200" x2="390" y2="200" stroke="#333" strokeWidth="1"/>
      {/* Big smile */}
      <path d="M383 208 Q390 214 397 208" fill="none" stroke="#8b5a2b" strokeWidth="1.8"/>
      <line x1="396" y1="230" x2="410" y2="242" stroke="#c89060" strokeWidth="6" strokeLinecap="round"/>
      <line x1="376" y1="232" x2="362" y2="242" stroke="#f8f8f8" strokeWidth="6" strokeLinecap="round"/>
      <line x1="384" y1="308" x2="380" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>
      <line x1="398" y1="308" x2="402" y2="340" stroke="#111" strokeWidth="9" strokeLinecap="round"/>

      {/* Student 5 — far right partial */}
      <circle cx="470" cy="205" r="18" fill="#b87858"/>
      <ellipse cx="470" cy="192" rx="18" ry="9" fill="#1a1008"/>
      <rect x="458" y="222" width="26" height="85" rx="7" fill="#7c3aed"/>
      <line x1="456" y1="232" x2="442" y2="246" stroke="#b87858" strokeWidth="6" strokeLinecap="round"/>
      <line x1="478" y1="234" x2="492" y2="242" stroke="#b87858" strokeWidth="6" strokeLinecap="round"/>
      <line x1="462" y1="307" x2="458" y2="340" stroke="#111" strokeWidth="8" strokeLinecap="round"/>
      <line x1="474" y1="307" x2="478" y2="340" stroke="#111" strokeWidth="8" strokeLinecap="round"/>

      {/* Subtle backpacks on floor */}
      <ellipse cx="85" cy="332" rx="18" ry="12" fill="#1a3a6c" opacity="0.6"/>
      <ellipse cx="450" cy="330" rx="16" ry="11" fill="#6a2a1a" opacity="0.6"/>
    </svg>
  )
}
