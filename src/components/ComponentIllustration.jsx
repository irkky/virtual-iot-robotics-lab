export default function ComponentIllustration({ type, color = '#49c6c9', label }) {
  const common = { stroke: '#203253', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const render = () => {
    switch (type) {
      case 'led': return <><path d="M60 58c-14-14-10-36 10-42 20 6 24 28 10 42z" fill={color} opacity=".9" {...common}/><path d="M63 58v31M77 58v31M59 71h22" {...common}/><path d="M90 23l12-8M94 35l14-1" {...common}/></>;
      case 'resistor': return <><path d="M15 55h24l7-14 12 28 12-28 12 28 9-14h34" fill="none" {...common}/><rect x="42" y="40" width="53" height="30" rx="13" fill={color} {...common}/><path d="M55 42v26M67 42v26M80 42v26" stroke="#9c5530" strokeWidth="5"/></>;
      case 'battery': return <><rect x="42" y="24" width="57" height="70" rx="8" fill={color} {...common}/><path d="M57 18h28v7H57z" fill="#203253"/><path d="M70 38v18M61 47h18M62 76h18" {...common}/></>;
      case 'button': return <><path d="M35 72h72v23H35z" fill="#d7e4ee" {...common}/><rect x="48" y="34" width="46" height="38" rx="8" fill={color} {...common}/><path d="M54 28h34v12H54zM45 95v14M97 95v14" fill="none" {...common}/></>;
      case 'buzzer': return <><ellipse cx="70" cy="55" rx="38" ry="34" fill={color} {...common}/><circle cx="70" cy="54" r="9" fill="#203253"/><path d="M50 87v18M90 87v18M108 35q13 20 0 40M116 28q20 27 0 54" fill="none" {...common}/></>;
      case 'breadboard': return <><rect x="20" y="25" width="100" height="70" rx="9" fill="#fff" {...common}/>{[35,49,71,85].map(y => [32,45,58,82,95,108].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#6b7991"/>))}<path d="M27 60h86" stroke="#d6dde8" strokeWidth="5"/><path d="M28 31h84M28 89h84" stroke={color} strokeWidth="2"/></>;
      case 'arduino': return <><path d="M24 31h88v65H24z" rx="9" fill={color} {...common}/><rect x="44" y="51" width="38" height="27" rx="3" fill="#263650"/><rect x="16" y="48" width="20" height="30" rx="3" fill="#dbe4ef" {...common}/><circle cx="97" cy="48" r="6" fill="#edf4fa"/><path d="M45 37h53M45 89h53" stroke="#152845" strokeWidth="5" strokeDasharray="3 6"/></>;
      case 'esp32': return <><rect x="37" y="17" width="66" height="95" rx="6" fill={color} {...common}/><rect x="51" y="38" width="38" height="47" rx="3" fill="#28364b"/><path d="M45 25h50l-6 10H51z" fill="#d7e3ed"/><path d="M28 25v80M112 25v80" stroke="#d5ad41" strokeWidth="5" strokeDasharray="2 7"/><path d="M60 93h20" stroke="#49c6c9" strokeWidth="4"/></>;
      case 'ultrasonic': return <><rect x="20" y="30" width="100" height="66" rx="7" fill={color} {...common}/><circle cx="48" cy="62" r="22" fill="#e8edf3" {...common}/><circle cx="92" cy="62" r="22" fill="#e8edf3" {...common}/><circle cx="48" cy="62" r="12" fill="#738096"/><circle cx="92" cy="62" r="12" fill="#738096"/><path d="M35 97v12M58 97v12M82 97v12M105 97v12" {...common}/></>;
      case 'ldr': return <><circle cx="70" cy="58" r="32" fill={color} {...common}/><path d="M52 41l10 8-10 9 10 9-10 9M70 26v64M70 41l10 8-10 9 10 9-10 9M62 90v19M78 90v19" fill="none" {...common}/><path d="M104 25l-14 14M112 39L98 50" {...common}/></>;
      case 'servo': return <><rect x="40" y="49" width="61" height="52" rx="7" fill={color} {...common}/><rect x="48" y="34" width="45" height="18" rx="5" fill="#dce7ef" {...common}/><circle cx="70" cy="43" r="7" fill="#203253"/><path d="M70 42l39-18" stroke="#f4f7fb" strokeWidth="10"/><path d="M70 42l39-18" {...common}/><path d="M53 101v10M88 101v10" {...common}/></>;
      case 'motor': return <><rect x="38" y="34" width="65" height="61" rx="15" fill={color} {...common}/><path d="M103 52h22v25h-22M26 64h12" fill="#dce5ed" {...common}/><path d="M20 64h18M54 43v43M87 43v43" {...common}/><circle cx="70" cy="64" r="13" fill="#fff" opacity=".65"/></>;
      default: return <circle cx="70" cy="62" r="40" fill={color} {...common}/>;
    }
  };
  return <div className="component-illustration" role="img" aria-label={label || type}><svg viewBox="0 0 140 125" aria-hidden="true">{render()}</svg></div>;
}
