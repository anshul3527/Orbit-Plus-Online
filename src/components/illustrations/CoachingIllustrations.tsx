// Orbit Plus — Coaching Illustrations (Physics-focused, Shubham Sir, no AI mentions)

// 1. Zoom-style Live Physics Class — teacher + students in grid
export function LiveGroupClassIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#18181b"/>
          <stop offset="100%" stopColor="#27272a"/>
        </linearGradient>
      </defs>
      {/* Zoom-style dark chrome */}
      <rect width="560" height="420" rx="16" fill="url(#bg1)"/>
      <rect x="0" y="0" width="560" height="44" rx="16" fill="#111111"/>
      <rect x="0" y="28" width="560" height="16" fill="#111111"/>
      {/* Zoom top bar */}
      <text x="16" y="28" fontSize="11" fill="#a1a1aa" fontFamily="sans-serif" fontWeight="600">Zoom Meeting</text>
      <rect x="390" y="10" width="84" height="22" rx="4" fill="#2563eb"/>
      <text x="432" y="25" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">Record ● 42:18</text>
      <rect x="480" y="10" width="64" height="22" rx="4" fill="#dc2626"/>
      <text x="512" y="25" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">End Call</text>

      {/* Main speaker — Shubham Sir (large tile left) */}
      <rect x="8" y="52" width="272" height="210" rx="8" fill="#1c1c1e"/>
      <rect x="8" y="52" width="272" height="210" rx="8" fill="none" stroke="#2563eb" strokeWidth="2"/>
      {/* Physics whiteboard background in teacher tile */}
      <rect x="20" y="62" width="248" height="130" rx="4" fill="#1e3a5f" opacity="0.6"/>
      {/* Physics equations on board */}
      <text x="144" y="84" textAnchor="middle" fontSize="10" fill="#93c5fd" fontFamily="serif" fontWeight="600">F = ma   |   v = u + at</text>
      <text x="144" y="104" textAnchor="middle" fontSize="9" fill="#7dd3fc" fontFamily="serif">s = ut + ½at²   |   v² = u² + 2as</text>
      <text x="144" y="122" textAnchor="middle" fontSize="9" fill="#bfdbfe" fontFamily="sans-serif">Newton's Laws of Motion — Class 11</text>
      {/* Force diagram */}
      <line x1="100" y1="158" x2="190" y2="158" stroke="#60a5fa" strokeWidth="1.5"/>
      <polygon points="190,154 200,158 190,162" fill="#60a5fa"/>
      <text x="145" y="148" textAnchor="middle" fontSize="8" fill="#93c5fd" fontFamily="sans-serif">F →</text>
      <rect x="110" y="150" width="50" height="16" rx="2" fill="#2563eb" opacity="0.6"/>
      <text x="135" y="162" textAnchor="middle" fontSize="8" fill="white" fontFamily="sans-serif">m = 5 kg</text>
      <text x="144" y="182" textAnchor="middle" fontSize="8" fill="#a5b4fc" fontFamily="sans-serif">a = 20 N / 5 kg = 4 m/s²</text>
      {/* Teacher avatar */}
      <circle cx="144" cy="218" r="20" fill="#1e40af" opacity="0.7"/>
      <circle cx="144" cy="210" r="11" fill="#bfdbfe" opacity="0.7"/>
      <ellipse cx="144" cy="232" rx="16" ry="9" fill="#bfdbfe" opacity="0.5"/>
      <text x="144" y="246" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">Shubham Sir</text>
      <text x="144" y="257" textAnchor="middle" fontSize="8" fill="#60a5fa" fontFamily="sans-serif">Physics — 12 yrs experience</text>
      {/* Speaking indicator */}
      <rect x="20" y="228" width="12" height="12" rx="2" fill="#22c55e"/>
      <text x="36" y="238" fontSize="8" fill="#86efac" fontFamily="sans-serif">● Speaking</text>

      {/* Student tiles — 6 in 2 columns right side */}
      {[
        { name: "Priya S.", city: "Mumbai", col: 0, row: 0, muted: false },
        { name: "Karan M.", city: "Delhi", col: 1, row: 0, muted: true },
        { name: "Rohit T.", city: "Pune", col: 0, row: 1, muted: true },
        { name: "Sneha K.", city: "Ahmedabad", col: 1, row: 1, muted: false },
        { name: "Dev P.", city: "Chennai", col: 0, row: 2, muted: true },
        { name: "Isha V.", city: "Jaipur", col: 1, row: 2, muted: true },
      ].map((s, i) => {
        const x = 288 + s.col * 136
        const y = 52 + s.row * 72
        const avatarColors = ["#1d4ed8","#0369a1","#7c3aed","#0f766e","#b45309","#be185d"]
        return (
          <g key={i}>
            <rect x={x} y={y} width="128" height="64" rx="6" fill="#1c1c1e"/>
            {!s.muted && <rect x={x} y={y} width="128" height="64" rx="6" fill="none" stroke="#2563eb" strokeWidth="1.5"/>}
            <circle cx={x+32} cy={y+28} r="16" fill={avatarColors[i]} opacity="0.5"/>
            <circle cx={x+32} cy={y+22} r="9" fill={avatarColors[i]} opacity="0.7"/>
            <ellipse cx={x+32} cy={y+40} rx="12" ry="6" fill={avatarColors[i]} opacity="0.4"/>
            <text x={x+75} y={y+24} fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">{s.name}</text>
            <text x={x+75} y={y+38} fontSize="8" fill="#71717a" fontFamily="sans-serif">{s.city}</text>
            {s.muted
              ? <text x={x+75} y={y+52} fontSize="8" fill="#71717a" fontFamily="sans-serif">🔇 Muted</text>
              : <text x={x+75} y={y+52} fontSize="8" fill="#86efac" fontFamily="sans-serif">🎤 On</text>
            }
          </g>
        )
      })}

      {/* Chat panel bottom */}
      <rect x="8" y="270" width="544" height="82" rx="8" fill="#111111"/>
      <text x="20" y="288" fontSize="8" fill="#52525b" fontFamily="sans-serif">CHAT</text>
      <rect x="20" y="293" width="200" height="20" rx="4" fill="#27272a"/>
      <text x="26" y="307" fontSize="8" fill="#a1a1aa" fontFamily="sans-serif">Priya: Sir, can you explain again?</text>
      <rect x="228" y="293" width="180" height="20" rx="4" fill="#1d3a5f"/>
      <text x="234" y="307" fontSize="8" fill="#93c5fd" fontFamily="sans-serif">Shubham Sir: Sure! v² = u² + 2as</text>
      <rect x="20" y="319" width="160" height="20" rx="4" fill="#27272a"/>
      <text x="26" y="333" fontSize="8" fill="#a1a1aa" fontFamily="sans-serif">Karan: What is u here?</text>
      <rect x="228" y="319" width="200" height="20" rx="4" fill="#1d3a5f"/>
      <text x="234" y="333" fontSize="8" fill="#93c5fd" fontFamily="sans-serif">Shubham Sir: u = initial velocity 🎯</text>

      {/* Zoom bottom toolbar */}
      <rect x="0" y="358" width="560" height="62" fill="#111111" rx="0"/>
      <rect x="0" y="358" width="560" height="62" fill="#111111"/>
      <rect x="0" y="390" width="560" height="30" fill="#111111"/>
      {[
        { label: "Mute", icon: "🎤", x: 50 },
        { label: "Video", icon: "📷", x: 130 },
        { label: "Security", icon: "🔒", x: 210 },
        { label: "Participants (7)", icon: "👥", x: 300 },
        { label: "Chat", icon: "💬", x: 400 },
        { label: "Share Screen", icon: "🖥️", x: 490 },
      ].map((btn, i) => (
        <g key={i}>
          <text x={btn.x} y={378} textAnchor="middle" fontSize="14" fontFamily="sans-serif">{btn.icon}</text>
          <text x={btn.x} y={393} textAnchor="middle" fontSize="7" fill="#71717a" fontFamily="sans-serif">{btn.label}</text>
        </g>
      ))}
    </svg>
  )
}

// 2. Google Meet — 1:1 Physics mentorship, Shubham Sir + student, shared notes
export function OneToOneMentorshipIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#111827"/>
          <stop offset="100%" stopColor="#1f2937"/>
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="16" fill="url(#bg2)"/>

      {/* Google Meet top bar */}
      <rect x="0" y="0" width="560" height="48" rx="16" fill="#202124"/>
      <rect x="0" y="32" width="560" height="16" fill="#202124"/>
      {/* Google Meet logo colors */}
      <rect x="16" y="14" width="6" height="20" rx="1" fill="#4285f4"/>
      <rect x="24" y="14" width="6" height="20" rx="1" fill="#ea4335"/>
      <rect x="32" y="14" width="6" height="20" rx="1" fill="#fbbc05"/>
      <rect x="40" y="14" width="6" height="20" rx="1" fill="#34a853"/>
      <text x="54" y="28" fontSize="11" fill="#e8eaed" fontFamily="sans-serif" fontWeight="500">Google Meet — 1:1 Physics Session</text>
      <text x="430" y="28" fontSize="9" fill="#9aa0a6" fontFamily="sans-serif">01:24:07</text>
      <rect x="456" y="12" width="88" height="24" rx="12" fill="#ea4335"/>
      <text x="500" y="28" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">Leave call</text>

      {/* Shubham Sir tile — left, large */}
      <rect x="8" y="56" width="284" height="260" rx="10" fill="#2a2b2f"/>
      <rect x="8" y="56" width="284" height="260" rx="10" fill="none" stroke="#4285f4" strokeWidth="2"/>
      {/* Shared whiteboard in teacher view */}
      <rect x="20" y="68" width="260" height="160" rx="6" fill="#1a2744"/>
      {/* Physics content on board */}
      <text x="150" y="92" textAnchor="middle" fontSize="10" fill="#60a5fa" fontFamily="sans-serif" fontWeight="700">Electrostatics — Chapter 1</text>
      <text x="36" y="112" fontSize="9" fill="#93c5fd" fontFamily="serif">Coulomb's Law:  F = k·q₁q₂/r²</text>
      <text x="36" y="130" fontSize="9" fill="#7dd3fc" fontFamily="serif">Electric Field:  E = F/q = kq/r²</text>
      <text x="36" y="148" fontSize="9" fill="#bfdbfe" fontFamily="serif">Potential:  V = kq/r</text>
      {/* Field line diagram */}
      <circle cx="180" cy="155" r="8" fill="#fbbf24" opacity="0.8"/>
      <text x="180" y="159" textAnchor="middle" fontSize="8" fill="#1a2744" fontFamily="sans-serif" fontWeight="700">+q</text>
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = angle * Math.PI / 180
        const x1 = 180 + 12 * Math.cos(rad)
        const y1 = 155 + 12 * Math.sin(rad)
        const x2 = 180 + 28 * Math.cos(rad)
        const y2 = 155 + 28 * Math.sin(rad)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arr)"/>
      })}
      <text x="150" y="200" textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="sans-serif">k = 9×10⁹ N·m²/C²</text>
      {/* Teacher avatar */}
      <circle cx="150" cy="250" r="26" fill="#1e3a8a" opacity="0.6"/>
      <circle cx="150" cy="240" r="14" fill="#bfdbfe" opacity="0.7"/>
      <ellipse cx="150" cy="268" rx="20" ry="10" fill="#bfdbfe" opacity="0.45"/>
      <text x="150" y="294" textAnchor="middle" fontSize="10" fill="white" fontFamily="sans-serif" fontWeight="600">Shubham Sir</text>
      <text x="150" y="308" textAnchor="middle" fontSize="8" fill="#60a5fa" fontFamily="sans-serif">Physics Specialist</text>
      <rect x="20" y="312" width="80" height="14" rx="7" fill="#22c55e" opacity="0.25"/>
      <text x="60" y="322" textAnchor="middle" fontSize="8" fill="#86efac" fontFamily="sans-serif">● Speaking</text>

      {/* Student tile — top right */}
      <rect x="300" y="56" width="252" height="140" rx="10" fill="#2a2b2f"/>
      <circle cx="426" cy="108" r="36" fill="#1e3a8a" opacity="0.5"/>
      <circle cx="426" cy="96" r="20" fill="#a5f3fc" opacity="0.5"/>
      <ellipse cx="426" cy="128" rx="28" ry="14" fill="#a5f3fc" opacity="0.3"/>
      <text x="426" y="160" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">Aryan Kapoor</text>
      <text x="426" y="173" textAnchor="middle" fontSize="8" fill="#9aa0a6" fontFamily="sans-serif">Class 12 · JEE Aspirant</text>
      <rect x="380" y="178" width="92" height="14" rx="7" fill="#27272a"/>
      <text x="426" y="188" textAnchor="middle" fontSize="8" fill="#9aa0a6" fontFamily="sans-serif">🔇 Muted</text>

      {/* Notes panel — bottom right */}
      <rect x="300" y="204" width="252" height="112" rx="10" fill="#f8fafc"/>
      <rect x="300" y="204" width="252" height="112" rx="10" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
      <text x="314" y="222" fontSize="8" fill="#64748b" fontFamily="sans-serif" fontWeight="700">📝 Session Notes</text>
      <line x1="312" y1="226" x2="540" y2="226" stroke="#e2e8f0" strokeWidth="0.8"/>
      <text x="314" y="242" fontSize="9" fill="#0f172a" fontFamily="serif">F = kq₁q₂/r²  →  Force ∝ 1/r²</text>
      <text x="314" y="258" fontSize="9" fill="#7c3aed" fontFamily="serif">E = kq/r²  (Vector quantity)</text>
      <text x="314" y="274" fontSize="8.5" fill="#0369a1" fontFamily="sans-serif">V is scalar — no direction needed</text>
      <line x1="312" y1="280" x2="540" y2="280" stroke="#e2e8f0" strokeWidth="0.8"/>
      <text x="314" y="294" fontSize="8" fill="#64748b" fontFamily="sans-serif">★ Practice: NCERT Ex 1.1–1.8</text>
      <text x="314" y="306" fontSize="8" fill="#64748b" fontFamily="sans-serif">★ Next: Gauss's Law</text>

      {/* Google Meet bottom bar */}
      <rect x="0" y="326" width="560" height="94" fill="#202124" rx="0"/>
      <rect x="0" y="326" width="560" height="94" fill="#202124"/>
      <rect x="0" y="390" width="560" height="30" fill="#202124"/>
      {[
        {icon:"🎤", label:"Mute", x:80, active:true},
        {icon:"📷", label:"Camera", x:180, active:true},
        {icon:"🖥️", label:"Present now", x:280, active:false},
        {icon:"⋮", label:"More options", x:380, active:false},
      ].map((b,i)=>(
        <g key={i}>
          <rect x={b.x-22} y={336} width="44" height="40" rx="22" fill={b.active?"#3c4043":"#3c4043"}/>
          <text x={b.x} y={362} textAnchor="middle" fontSize="16" fontFamily="sans-serif">{b.icon}</text>
          <text x={b.x} y={386} textAnchor="middle" fontSize="7" fill="#9aa0a6" fontFamily="sans-serif">{b.label}</text>
        </g>
      ))}
      <rect x="460" y="336" width="88" height="40" rx="20" fill="#ea4335"/>
      <text x="504" y="362" textAnchor="middle" fontSize="22" fontFamily="sans-serif">📵</text>
      <text x="504" y="386" textAnchor="middle" fontSize="7" fill="#9aa0a6" fontFamily="sans-serif">Leave call</text>
    </svg>
  )
}

// 3. Demo call — Google Meet welcome screen, personalized physics plan
export function DemoCallIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a"/>
          <stop offset="100%" stopColor="#1e3a8a"/>
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="16" fill="url(#bg3)"/>
      {/* Meet top bar */}
      <rect x="0" y="0" width="560" height="46" rx="16" fill="#202124"/>
      <rect x="0" y="30" width="560" height="16" fill="#202124"/>
      <rect x="16" y="13" width="6" height="20" rx="1" fill="#4285f4"/>
      <rect x="24" y="13" width="6" height="20" rx="1" fill="#ea4335"/>
      <rect x="32" y="13" width="6" height="20" rx="1" fill="#fbbc05"/>
      <rect x="40" y="13" width="6" height="20" rx="1" fill="#34a853"/>
      <text x="56" y="27" fontSize="11" fill="#e8eaed" fontFamily="sans-serif">Free Demo Class — Physics (JEE)</text>
      <rect x="460" y="11" width="88" height="24" rx="12" fill="#34a853"/>
      <text x="504" y="27" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif">● Live Now</text>

      {/* Teacher tile left */}
      <rect x="8" y="54" width="240" height="200" rx="10" fill="#2a2b2f"/>
      <rect x="8" y="54" width="240" height="200" rx="10" fill="none" stroke="#34a853" strokeWidth="2"/>
      <circle cx="128" cy="140" r="46" fill="#1e3a8a" opacity="0.5"/>
      <circle cx="128" cy="122" r="26" fill="#bfdbfe" opacity="0.6"/>
      <ellipse cx="128" cy="170" rx="38" ry="18" fill="#bfdbfe" opacity="0.4"/>
      <text x="128" y="215" textAnchor="middle" fontSize="10" fill="white" fontFamily="sans-serif" fontWeight="600">Shubham Sir</text>
      <text x="128" y="230" textAnchor="middle" fontSize="8" fill="#4ade80" fontFamily="sans-serif">🎤 Welcome! Free Demo Class</text>
      <text x="128" y="244" textAnchor="middle" fontSize="18" fontFamily="sans-serif">👋</text>

      {/* Welcome badge */}
      <rect x="18" y="64" width="220" height="24" rx="8" fill="#34a853" opacity="0.25"/>
      <text x="128" y="80" textAnchor="middle" fontSize="9" fill="#86efac" fontFamily="sans-serif">✓ Your FREE Physics demo class!</text>

      {/* Student plan card — right */}
      <rect x="260" y="54" width="292" height="200" rx="10" fill="#f0f9ff"/>
      <rect x="260" y="54" width="292" height="200" rx="10" fill="none" stroke="#0284c7" strokeWidth="1" opacity="0.4"/>
      <text x="406" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e" fontFamily="sans-serif">Your Physics Roadmap</text>
      <line x1="272" y1="84" x2="540" y2="84" stroke="#bae6fd" strokeWidth="1"/>
      {[
        { icon: "🎯", text: "Goal: JEE Advanced 2026" },
        { icon: "⚡", text: "Focus: Physics (Mechanics + EM)" },
        { icon: "📖", text: "Level: Class 12 / NCERT Base" },
        { icon: "⏰", text: "Schedule: 1hr daily + weekend test" },
        { icon: "📊", text: "Week 1: Newton's Laws + Kinematics" },
      ].map((item, i) => (
        <g key={i}>
          <rect x="272" y={92 + i*30} width="268" height="22" rx="6" fill="#e0f2fe" opacity="0.6"/>
          <text x="284" y={107 + i*30} fontSize="9" fill="#0369a1" fontFamily="sans-serif">{item.icon}  {item.text}</text>
        </g>
      ))}
      <rect x="272" y="246" width="268" height="20" rx="10" fill="#0284c7"/>
      <text x="406" y="260" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif" fontWeight="600">Enroll in Physics Batch →</text>

      {/* Chat */}
      <rect x="8" y="264" width="544" height="96" rx="8" fill="#202124"/>
      <text x="20" y="282" fontSize="8" fill="#52525b" fontFamily="sans-serif">CHAT</text>
      <rect x="20" y="287" width="230" height="20" rx="4" fill="#27272a"/>
      <text x="26" y="301" fontSize="8" fill="#a1a1aa" fontFamily="sans-serif">Student: How is the batch size?</text>
      <rect x="280" y="287" width="256" height="20" rx="4" fill="#1d3a5f"/>
      <text x="286" y="301" fontSize="8" fill="#93c5fd" fontFamily="sans-serif">Shubham Sir: Max 8 students per batch</text>
      <rect x="20" y="313" width="210" height="20" rx="4" fill="#27272a"/>
      <text x="26" y="327" fontSize="8" fill="#a1a1aa" fontFamily="sans-serif">Student: Are recordings available?</text>
      <rect x="280" y="313" width="256" height="20" rx="4" fill="#1d3a5f"/>
      <text x="286" y="327" fontSize="8" fill="#93c5fd" fontFamily="sans-serif">Shubham Sir: Yes! Full session notes provided 📝</text>
      <rect x="20" y="340" width="400" height="14" rx="4" fill="#27272a" opacity="0.5"/>
      <text x="26" y="351" fontSize="7.5" fill="#52525b" fontFamily="sans-serif">Type a message...</text>
    </svg>
  )
}

// 4. Weekly tracking dashboard — NO AI, performance charts physics focus
export function AITestTrackingIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a"/>
          <stop offset="100%" stopColor="#1e293b"/>
        </linearGradient>
        <linearGradient id="bar-mech" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6"/>
          <stop offset="100%" stopColor="#60a5fa"/>
        </linearGradient>
        <linearGradient id="bar-em" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8b5cf6"/>
          <stop offset="100%" stopColor="#a78bfa"/>
        </linearGradient>
        <linearGradient id="bar-thermo" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#06b6d4"/>
          <stop offset="100%" stopColor="#22d3ee"/>
        </linearGradient>
        <linearGradient id="bar-optics" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22c55e"/>
          <stop offset="100%" stopColor="#4ade80"/>
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="16" fill="url(#bg4)"/>

      {/* Header */}
      <rect x="0" y="0" width="560" height="48" rx="16" fill="#0a0f1e"/>
      <rect x="0" y="32" width="560" height="16" fill="#0a0f1e"/>
      <text x="22" y="28" fontSize="12" fontWeight="700" fill="white" fontFamily="sans-serif">Orbit Plus — Weekly Performance Report</text>
      <rect x="448" y="10" width="98" height="22" rx="11" fill="#1d4ed8"/>
      <text x="497" y="25" textAnchor="middle" fontSize="9" fill="white" fontFamily="sans-serif">Week 6 · Physics</text>

      {/* Student card */}
      <rect x="10" y="56" width="196" height="96" rx="10" fill="#1e293b"/>
      <rect x="10" y="56" width="196" height="96" rx="10" fill="none" stroke="#334155" strokeWidth="1"/>
      <circle cx="50" cy="86" r="20" fill="#1e3a8a" opacity="0.7"/>
      <circle cx="50" cy="79" r="11" fill="#93c5fd" opacity="0.7"/>
      <ellipse cx="50" cy="99" rx="16" ry="8" fill="#93c5fd" opacity="0.4"/>
      <text x="86" y="78" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">Aryan K.</text>
      <text x="86" y="93" fontSize="8" fill="#94a3b8" fontFamily="sans-serif">Class 12 · JEE Adv</text>
      <text x="86" y="108" fontSize="8" fill="#22c55e" fontFamily="sans-serif">↑ Rank: #1240 → #680</text>
      <text x="18" y="140" fontSize="8" fill="#64748b" fontFamily="sans-serif">Streak: 🔥 10 days  |  Tests: 18 done</text>

      {/* Overall ring */}
      <rect x="218" y="56" width="128" height="96" rx="10" fill="#1e293b"/>
      <rect x="218" y="56" width="128" height="96" rx="10" fill="none" stroke="#334155" strokeWidth="1"/>
      <circle cx="282" cy="98" r="32" fill="none" stroke="#334155" strokeWidth="6"/>
      <circle cx="282" cy="98" r="32" fill="none" stroke="#3b82f6" strokeWidth="6"
        strokeDasharray="134 68" strokeDashoffset="42" strokeLinecap="round"/>
      <text x="282" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill="white" fontFamily="sans-serif">65%</text>
      <text x="282" y="108" textAnchor="middle" fontSize="7" fill="#94a3b8" fontFamily="sans-serif">Overall</text>
      <text x="282" y="142" textAnchor="middle" fontSize="8" fill="#60a5fa" fontFamily="sans-serif">Target: 80%</text>

      {/* Trend chart */}
      <rect x="358" y="56" width="190" height="96" rx="10" fill="#1e293b"/>
      <rect x="358" y="56" width="190" height="96" rx="10" fill="none" stroke="#334155" strokeWidth="1"/>
      <text x="453" y="74" textAnchor="middle" fontSize="9" fill="#94a3b8" fontFamily="sans-serif">Score Trend (6 weeks)</text>
      <polyline points="372,134 398,128 424,122 450,115 476,106 520,92"
        fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
      <polygon points="372,134 398,128 424,122 450,115 476,106 520,92 520,142 372,142"
        fill="#3b82f6" opacity="0.1"/>
      {[[372,134],[398,128],[424,122],[450,115],[476,106],[520,92]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="3" fill="#3b82f6"/>
      ))}
      {["W1","W2","W3","W4","W5","W6"].map((w,i)=>(
        <text key={i} x={372+i*30} y={150} textAnchor="middle" fontSize="7" fill="#475569" fontFamily="sans-serif">{w}</text>
      ))}

      {/* Physics topic bars */}
      <rect x="10" y="164" width="538" height="172" rx="10" fill="#1e293b"/>
      <rect x="10" y="164" width="538" height="172" rx="10" fill="none" stroke="#334155" strokeWidth="1"/>
      <text x="279" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">Physics — Topic Performance</text>
      {[
        { label:"Mechanics", bar:"bar-mech", width:240, pct:"65%", delta:"↑ +8%", dColor:"#22c55e" },
        { label:"Electrostatics", bar:"bar-em", width:270, pct:"73%", delta:"↑ +11%", dColor:"#22c55e" },
        { label:"Thermodynamics", bar:"bar-thermo", width:198, pct:"53%", delta:"↓ –2%", dColor:"#f87171" },
        { label:"Ray Optics", bar:"bar-optics", width:222, pct:"60%", delta:"↑ +5%", dColor:"#22c55e" },
      ].map((row, i) => (
        <g key={i}>
          <text x="24" y={210 + i*34} fontSize="9" fill="#94a3b8" fontFamily="sans-serif">{row.label}</text>
          <rect x="140" y={196 + i*34} width="330" height="16" rx="4" fill="#0f172a" opacity="0.6"/>
          <rect x="140" y={196 + i*34} width={row.width} height="16" rx="4" fill={`url(#${row.bar})`}/>
          <text x="480" y={209 + i*34} fontSize="9" fill="white" fontFamily="sans-serif">{row.pct}</text>
          <text x="510" y={209 + i*34} fontSize="8" fill={row.dColor} fontFamily="sans-serif">{row.delta}</text>
        </g>
      ))}
      <rect x="24" y="322" width="522" height="8" rx="4" fill="#0f172a" opacity="0.4"/>

      {/* Next test */}
      <rect x="10" y="346" width="538" height="52" rx="10" fill="#0f172a"/>
      <text x="190" y="368" textAnchor="middle" fontSize="9" fill="#94a3b8" fontFamily="sans-serif">Next Weekly Test</text>
      <text x="190" y="386" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="sans-serif">Physics Test #7 · Sunday 10AM</text>
      <rect x="370" y="354" width="166" height="36" rx="8" fill="#1d4ed8"/>
      <text x="453" y="376" textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">Start Revision Now →</text>
    </svg>
  )
}

// 5. Offline coaching classroom — students studying at desks, whiteboard
export function OfflineCoachingIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc"/>
          <stop offset="100%" stopColor="#eff6ff"/>
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="16" fill="url(#bg5)"/>

      {/* Room ceiling / wall */}
      <rect x="0" y="0" width="560" height="180" rx="0" fill="#f1f5f9" opacity="0.8"/>
      <rect x="0" y="0" width="560" height="16" rx="0" fill="#e2e8f0"/>
      {/* Floor */}
      <rect x="0" y="300" width="560" height="120" fill="#f0f4f8"/>
      <line x1="0" y1="300" x2="560" y2="300" stroke="#cbd5e1" strokeWidth="1.5"/>

      {/* Whiteboard on wall */}
      <rect x="80" y="24" width="400" height="160" rx="4" fill="white" stroke="#94a3b8" strokeWidth="2"/>
      <rect x="80" y="24" width="400" height="8" rx="4" fill="#64748b"/>
      {/* Board tray */}
      <rect x="80" y="176" width="400" height="8" rx="2" fill="#94a3b8"/>
      {/* Physics content on whiteboard */}
      <text x="280" y="52" textAnchor="middle" fontSize="11" fill="#1e3a8a" fontFamily="sans-serif" fontWeight="700">Laws of Motion — Class 11 Physics</text>
      <text x="100" y="76" fontSize="10" fill="#1d4ed8" fontFamily="serif">Newton's 1st:  An object at rest stays at rest unless acted upon</text>
      <text x="100" y="96" fontSize="10" fill="#1d4ed8" fontFamily="serif">Newton's 2nd:  F = ma  (Net force = mass × acceleration)</text>
      <text x="100" y="116" fontSize="10" fill="#1d4ed8" fontFamily="serif">Newton's 3rd:  Every action has an equal and opposite reaction</text>
      {/* Free body diagram */}
      <rect x="340" y="124" width="40" height="28" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.5"/>
      <text x="360" y="142" textAnchor="middle" fontSize="8" fill="#1e3a8a" fontFamily="sans-serif">Box</text>
      <line x1="380" y1="138" x2="420" y2="138" stroke="#dc2626" strokeWidth="2"/>
      <polygon points="420,134 430,138 420,142" fill="#dc2626"/>
      <text x="425" y="130" fontSize="7" fill="#dc2626" fontFamily="sans-serif">F=20N</text>
      <line x1="360" y1="152" x2="360" y2="172" stroke="#16a34a" strokeWidth="1.5"/>
      <text x="370" y="168" fontSize="7" fill="#16a34a" fontFamily="sans-serif">mg</text>
      <line x1="340" y1="138" x2="300" y2="138" stroke="#7c3aed" strokeWidth="1.5"/>
      <text x="272" y="134" fontSize="7" fill="#7c3aed" fontFamily="sans-serif">friction</text>
      <text x="100" y="164" fontSize="9" fill="#64748b" fontFamily="sans-serif">Solve: If m=2kg, F=20N, friction=8N → Find acceleration</text>

      {/* Teacher standing at board */}
      <circle cx="52" cy="130" r="20" fill="#f3d5b5"/>
      <rect x="38" y="150" width="28" height="60" rx="4" fill="#1e40af"/>
      <line x1="52" y1="170" x2="78" y2="150" stroke="#f3d5b5" strokeWidth="6" strokeLinecap="round"/>
      {/* Marker in hand */}
      <line x1="78" y1="150" x2="84" y2="146" stroke="#374151" strokeWidth="3" strokeLinecap="round"/>
      <line x1="52" y1="170" x2="36" y2="192" stroke="#f3d5b5" strokeWidth="6" strokeLinecap="round"/>
      <line x1="38" y1="210" x2="44" y2="240" stroke="#1e40af" strokeWidth="8" strokeLinecap="round"/>
      <line x1="66" y1="210" x2="60" y2="240" stroke="#1e40af" strokeWidth="8" strokeLinecap="round"/>

      {/* Student desks — 3 rows */}
      {[
        {x:120,y:248,name:"Aryan",color:"#dbeafe"},
        {x:230,y:248,name:"Meera",color:"#fce7f3"},
        {x:340,y:248,name:"Vikram",color:"#d1fae5"},
        {x:450,y:248,name:"Priya",color:"#fef3c7"},
        {x:175,y:300,name:"Rohan",color:"#ede9fe"},
        {x:285,y:300,name:"Siya",color:"#fce7f3"},
        {x:395,y:300,name:"Dev",color:"#dbeafe"},
      ].map((s, i) => (
        <g key={i}>
          {/* Desk */}
          <rect x={s.x-32} y={s.y+28} width="64" height="36" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
          {/* Notebook on desk */}
          <rect x={s.x-22} y={s.y+32} width="40" height="28" rx="2" fill={s.color} stroke="#94a3b8" strokeWidth="0.5"/>
          <line x1={s.x-18} y1={s.y+40} x2={s.x+14} y2={s.y+40} stroke="#94a3b8" strokeWidth="0.5"/>
          <line x1={s.x-18} y1={s.y+47} x2={s.x+14} y2={s.y+47} stroke="#94a3b8" strokeWidth="0.5"/>
          {/* Student person */}
          <circle cx={s.x} cy={s.y+12} r="12" fill="#f3d5b5"/>
          <rect x={s.x-10} y={s.y+24} width="20" height="24" rx="3" fill={["#1e40af","#7c3aed","#065f46","#92400e","#6b21a8","#be185d","#0369a1"][i]}/>
          <text x={s.x} y={s.y+72} textAnchor="middle" fontSize="7.5" fill="#475569" fontFamily="sans-serif">{s.name}</text>
        </g>
      ))}

      {/* Window on left wall */}
      <rect x="0" y="40" width="60" height="80" rx="4" fill="#bfdbfe" opacity="0.6" stroke="#93c5fd" strokeWidth="1"/>
      <line x1="30" y1="40" x2="30" y2="120" stroke="#93c5fd" strokeWidth="0.8"/>
      <line x1="0" y1="80" x2="60" y2="80" stroke="#93c5fd" strokeWidth="0.8"/>

      {/* Orbit Plus banner */}
      <rect x="460" y="30" width="88" height="24" rx="4" fill="#1d4ed8"/>
      <text x="504" y="46" textAnchor="middle" fontSize="8" fill="white" fontFamily="sans-serif" fontWeight="700">ORBIT PLUS</text>
    </svg>
  )
}

// 6. Results achievement — physics toppers
export function ResultsAchievementIllustration() {
  return (
    <svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg6" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f2040"/>
          <stop offset="100%" stopColor="#1a3a6a"/>
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="100%" stopColor="#d97706"/>
        </linearGradient>
      </defs>
      <rect width="560" height="420" rx="16" fill="url(#bg6)"/>
      {/* Confetti */}
      {[[40,25],[120,45],[200,18],[320,42],[420,22],[500,50],[80,75],[460,65],[180,70],[360,28],[550,38],[30,55]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r={3+(i%3)} fill={["#fbbf24","#60a5fa","#34d399","#f472b6"][i%4]} opacity="0.7"/>
      ))}
      {[[60,95],[500,85],[280,32],[140,95],[420,90]].map(([x,y],i)=>(
        <rect key={i} x={x} y={y} width="6" height="6" rx="1"
          fill={["#f472b6","#34d399","#fbbf24","#60a5fa"][i%4]} opacity="0.6"
          transform={`rotate(${i*15},${x+3},${y+3})`}/>
      ))}

      {/* Main achievement card */}
      <rect x="110" y="55" width="340" height="190" rx="16" fill="#0a1628" opacity="0.95"/>
      <rect x="110" y="55" width="340" height="190" rx="16" fill="none" stroke="url(#gold)" strokeWidth="2"/>
      <text x="280" y="108" textAnchor="middle" fontSize="38" fontFamily="sans-serif">🏆</text>
      <text x="280" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fbbf24" fontFamily="sans-serif">NEET 2025</text>
      <text x="280" y="160" textAnchor="middle" fontSize="24" fontWeight="700" fill="white" fontFamily="sans-serif">150/180</text>
      <text x="280" y="178" textAnchor="middle" fontSize="9" fill="#93c5fd" fontFamily="sans-serif">Physics Score · NEET 2025</text>
      <line x1="135" y1="190" x2="425" y2="190" stroke="#1e3a8a" strokeWidth="1"/>
      <text x="280" y="208" textAnchor="middle" fontSize="9" fill="#64748b" fontFamily="sans-serif">Mentored by Orbit Plus · 12 months</text>
      <text x="280" y="226" textAnchor="middle" fontSize="9" fill="#22c55e" fontFamily="sans-serif">📈 Physics: 150/180 · Top NEET Scorer</text>

      {/* 3 student cards */}
      {[
        { name:"Rahul S.", exam:"NEET 2025", score:"99.1 %ile", rank:"150/180", color:"#3b82f6", physics:"Physics: 150/180" },
        { name:"Priya K.", exam:"NEET 2025", score:"98.6 %ile", rank:"145/180", color:"#06b6d4", physics:"Physics: 145/180" },
        { name:"Arjun M.", exam:"JEE Mains 2025", score:"99.4 %ile", rank:"AIR 420", color:"#f59e0b", physics:"Physics: 99/120" },
        { name:"Aryan K.", exam:"JEE Mains 2025", score:"99.4 %ile", rank:"AIR 520", color:"#f59e0b", physics:"Physics: 99/120" },
      ].map((s, i) => (
        <g key={i}>
          <rect x={20+i*178} y={268} width="162" height="120" rx="10" fill="#0a1628" opacity="0.9"/>
          <rect x={20+i*178} y={268} width="162" height="120" rx="10" fill="none" stroke={s.color} strokeWidth="1" opacity="0.6"/>
          <circle cx={101+i*178} cy={296} r="16" fill={s.color} opacity="0.3"/>
          <circle cx={101+i*178} cy={289} r="9" fill={s.color} opacity="0.6"/>
          <ellipse cx={101+i*178} cy={308} rx="14" ry="7" fill={s.color} opacity="0.3"/>
          <text x={101+i*178} y={328} textAnchor="middle" fontSize="9" fontWeight="700" fill="white" fontFamily="sans-serif">{s.name}</text>
          <text x={101+i*178} y={342} textAnchor="middle" fontSize="7.5" fill="#94a3b8" fontFamily="sans-serif">{s.exam}</text>
          <text x={101+i*178} y={358} textAnchor="middle" fontSize="11" fontWeight="700" fill={s.color} fontFamily="sans-serif">{s.rank}</text>
          <text x={101+i*178} y={372} textAnchor="middle" fontSize="7.5" fill="#22c55e" fontFamily="sans-serif">{s.physics}</text>
          <text x={101+i*178} y={384} textAnchor="middle" fontSize="7" fill="#64748b" fontFamily="sans-serif">{s.score}</text>
        </g>
      ))}
    </svg>
  )
}

// 7. Online teaching quality — feature highlights, physics-focused
export function OnlineTeachingQualityIllustration() {
  return (
    <svg viewBox="0 0 560 520" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <defs>
        <linearGradient id="bg7" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a"/>
          <stop offset="100%" stopColor="#1e3a8a"/>
        </linearGradient>
      </defs>
      <rect width="560" height="520" rx="16" fill="url(#bg7)"/>
      <text x="280" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="white" fontFamily="sans-serif">Why Orbit Plus Works</text>
      {[
        { icon:"🎯", title:"1:1 Mentorship", desc:"Direct guidance from Shubham Sir — no crowded lectures", color:"#3b82f6", prog:190 },
        { icon:"📊", title:"Weekly Performance Tests", desc:"Topic-wise tests every week with detailed feedback", color:"#8b5cf6", prog:210 },
        { icon:"📝", title:"Weekly Progress Reports", desc:"Track every topic — parents kept in the loop", color:"#06b6d4", prog:175 },
        { icon:"✅", title:"75% Board Marks Guarantee", desc:"Structured syllabus ensures subject excellence", color:"#22c55e", prog:220 },
        { icon:"📚", title:"NCERT Foundation First", desc:"Concepts first — then JEE/NEET level application", color:"#f59e0b", prog:185 },
        { icon:"⏱️", title:"600+ Class Hours", desc:"Live sessions with full topic coverage", color:"#f472b6", prog:200 },
      ].map((f, i) => {
        const col = i % 2
        const row = Math.floor(i / 2)
        const x = 16 + col * 272
        const y = 60 + row * 120
        return (
          <g key={i}>
            <rect x={x} y={y} width="256" height="100" rx="12" fill="#0d1b38" opacity="0.9"/>
            <rect x={x} y={y} width="256" height="100" rx="12" fill="none" stroke={f.color} strokeWidth="1.2" opacity="0.5"/>
            <rect x={x+12} y={y+14} width="36" height="36" rx="10" fill={f.color} opacity="0.2"/>
            <text x={x+30} y={y+38} textAnchor="middle" fontSize="18" fontFamily="sans-serif">{f.icon}</text>
            <text x={x+60} y={y+32} fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">{f.title}</text>
            <text x={x+60} y={y+48} fontSize="8" fill="#94a3b8" fontFamily="sans-serif">{f.desc}</text>
            <rect x={x+12} y={y+72} width="232" height="6" rx="3" fill="#1e3a8a" opacity="0.5"/>
            <rect x={x+12} y={y+72} width={f.prog} height="6" rx="3" fill={f.color} opacity="0.8"/>
          </g>
        )
      })}
      {/* Bottom stat strip */}
      <rect x="16" y="422" width="528" height="72" rx="12" fill="#0d1b38" opacity="0.9"/>
      <rect x="16" y="422" width="528" height="72" rx="12" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.3"/>
      <text x="280" y="444" textAnchor="middle" fontSize="9" fill="#94a3b8" fontFamily="sans-serif">Student Results — Orbit Plus</text>
      {[
        { val:"3,000+", label:"Students Mentored" },
        { val:"99.4%", label:"JEE Percentile (Top)" },
        { val:"150/180", label:"Top Physics Score" },
        { val:"12+ Yrs", label:"Teaching Experience" },
      ].map((s,i)=>(
        <g key={i}>
          <text x={76+i*132} y={470} textAnchor="middle" fontSize="14" fontWeight="700" fill="white" fontFamily="sans-serif">{s.val}</text>
          <text x={76+i*132} y={486} textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="sans-serif">{s.label}</text>
        </g>
      ))}
    </svg>
  )
}
