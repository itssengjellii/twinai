
'use strict';
 
// ══ LOADING SCREEN ══════════════════════════════
const msgs = ['Initializing...','Loading Database...','Calibrating AI...','System Ready.'];
(function() {
  const screen = document.getElementById('loading-screen');
  const fill   = document.getElementById('loaderFill');
  const pct    = document.getElementById('loaderPct');
  const msg    = document.getElementById('loaderMsg');
  const canvas = document.getElementById('loader-canvas');
  const ctx    = canvas.getContext('2d');
 
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
 
  // Draw fine grid lines on loading canvas
  const pts = Array.from({length:90}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
    r: Math.random()*1.2+.3
  }));
 
  function drawPts() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // draw connections
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<100){
        ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y);
        ctx.strokeStyle=`rgba(255,255,255,${0.06*(1-d/100)})`; ctx.lineWidth=.5; ctx.stroke();
      }
    }
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(255,255,255,0.25)'; ctx.fill();
    });
    requestAnimationFrame(drawPts);
  }
  drawPts();
 
  let progress=0, mi=0;
  const iv = setInterval(()=>{
    progress += Math.random()*4+1;
    if(progress>100) progress=100;
    fill.style.width = progress+'%';
    pct.textContent  = Math.floor(progress)+'%';
    const ni = Math.floor((progress/100)*msgs.length);
    if(ni!==mi&&ni<msgs.length){ mi=ni; msg.textContent=msgs[mi]; }
    if(progress>=100){
      clearInterval(iv);
      setTimeout(()=>{
        screen.classList.add('gone');
        initReveal();
        animateCounters();
        // trigger stroke text fill
        setTimeout(()=>{ document.querySelectorAll('.stroke-text').forEach(el=>el.classList.add('filled')); }, 200);
      }, 400);
    }
  }, 60);
})();
 
// ══ HERO CANVAS ══════════════════════════════════
(function() {
  const canvas=document.getElementById('hero-canvas');
  const ctx=canvas.getContext('2d');
  let W,H,particles;
  function resize(){ W=canvas.width=canvas.offsetWidth; H=canvas.height=canvas.offsetHeight; }
  class P {
    constructor(){ this.reset(); }
    reset(){
      this.x=Math.random()*W; this.y=Math.random()*H;
      this.vx=(Math.random()-.5)*.35; this.vy=(Math.random()-.5)*.35;
      this.r=Math.random()*1.5+.4; this.op=Math.random()*.4+.1;
    }
    update(){ this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>W||this.y<0||this.y>H)this.reset(); }
    draw(){
      ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,255,255,${this.op})`; ctx.fill();
    }
  }
  function init(){ resize(); particles=Array.from({length:70},()=>new P()); }
  function connect(){
    for(let i=0;i<particles.length;i++) for(let j=i+1;j<particles.length;j++){
      const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<110){
        ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y);
        ctx.strokeStyle=`rgba(255,255,255,${0.05*(1-d/110)})`; ctx.lineWidth=.4; ctx.stroke();
      }
    }
  }
  function loop(){ ctx.clearRect(0,0,W,H); particles.forEach(p=>{p.update();p.draw();}); connect(); requestAnimationFrame(loop); }
  window.addEventListener('resize',init); init(); loop();
})();
 
// ══ ABOUT CANVAS — Mesh ════════════════════════
(function() {
  const canvas=document.getElementById('about-canvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let t=0;
  function resize(){ canvas.width=canvas.offsetWidth; canvas.height=canvas.offsetHeight; }
  function draw(){
    const W=canvas.width, H=canvas.height;
    ctx.clearRect(0,0,W,H);
    const cols=16, rows=10, cw=W/cols, ch=H/rows;
    for(let r=0;r<=rows;r++){
      ctx.beginPath();
      for(let c=0;c<=cols;c++){
        const x=c*cw;
        const y=r*ch + Math.sin((c/cols+t)*Math.PI*2.5)*10 + Math.cos((r/rows+t*.6)*Math.PI*1.8)*6;
        c===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.strokeStyle=`rgba(255,255,255,${.04+.02*Math.sin(r+t)})`;ctx.lineWidth=.7;ctx.stroke();
    }
    for(let c=0;c<=cols;c++){
      ctx.beginPath();
      for(let r=0;r<=rows;r++){
        const x=c*cw+Math.sin((r/rows+t*.5)*Math.PI*2)*8;
        const y=r*ch;
        r===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.strokeStyle=`rgba(255,255,255,${.03+.015*Math.cos(c+t)})`;ctx.lineWidth=.7;ctx.stroke();
    }
    t+=.004; requestAnimationFrame(draw);
  }
  window.addEventListener('resize',resize); resize(); draw();
})();
 
// ══ NAVBAR SCROLL ══════════════════════════════
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY>50);
});
 
// ══ SIDEBAR ════════════════════════════════════
function openSidebar(){
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sb-overlay').classList.add('show');
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sb-overlay').classList.remove('show');
}
 
// ══ REVEAL ═════════════════════════════════════
function initReveal(){
  const ob = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>ob.observe(el));
}
 
// ══ COUNTERS ═══════════════════════════════════
function animateCounters(){
  document.querySelectorAll('.hstat-n').forEach(el=>{
    const target=parseInt(el.dataset.target,10);
    let cur=0; const step=target/40;
    const iv=setInterval(()=>{ cur+=step; if(cur>=target){cur=target;clearInterval(iv);} el.textContent=Math.floor(cur); },35);
  });
}
 
// ══ SOUND ══════════════════════════════════════
let audioCtx=null, soundOn=true;
function ac(){ if(!audioCtx) audioCtx=new(window.AudioContext||window.webkitAudioContext)(); return audioCtx; }
function playSound(type){
  if(!soundOn) return;
  try{
    const ctx=ac(), o=ctx.createOscillator(), g=ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if(type==='send'){
      o.frequency.setValueAtTime(700,ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(1100,ctx.currentTime+.1);
      g.gain.setValueAtTime(.06,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.12);
      o.start(ctx.currentTime); o.stop(ctx.currentTime+.12);
    } else if(type==='recv'){
      o.type='sine';
      o.frequency.setValueAtTime(500,ctx.currentTime);
      o.frequency.setValueAtTime(800,ctx.currentTime+.07);
      o.frequency.setValueAtTime(1000,ctx.currentTime+.14);
      g.gain.setValueAtTime(.05,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.22);
      o.start(ctx.currentTime); o.stop(ctx.currentTime+.22);
    } else {
      o.frequency.setValueAtTime(400,ctx.currentTime);
      g.gain.setValueAtTime(.04,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.07);
      o.start(ctx.currentTime); o.stop(ctx.currentTime+.07);
    }
  }catch(e){}
}
 
document.getElementById('soundBtn').addEventListener('click',()=>{
  soundOn=!soundOn;
  document.getElementById('soundIcon').className = soundOn ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
});
 
// ══ AI KNOWLEDGE ═══════════════════════════════
const techKeys = [
  'code','coding','program','programming','python','javascript','java','rust','go','swift',
  'typescript','c++','c#','ruby','php','kotlin','algorithm','data structure','api','framework',
  'debug','compiler','git','github','ai','artificial intelligence','machine learning','deep learning',
  'neural','llm','gpt','transformer','diffusion','model','training','dataset','inference','opencv',
  'tensorflow','pytorch','f1','formula','aerodynamic','downforce','drs','kers','telemetry','mgu',
  'cpu','gpu','processor','ram','ssd','motherboard','pc','desktop','laptop','overclocking',
  'benchmark','hardware','computer','quantum','gaming','game','esport','fps','vr','console',
  'xbox','playstation','nintendo','ray trac','unity','unreal','cyber','security','hacking',
  'malware','ransomware','phishing','firewall','vpn','encryption','vulnerability','pentest',
  'robot','robotics','automation','drone','humanoid','sensor','lidar','ros','web','website',
  'html','css','react','vue','angular','next','node','api','rest','graphql','devops','docker',
  'kubernetes','software','app','os','linux','windows','macos','firmware','embedded','iot',
  'tech','technology','digital','semiconductor','3d print',
  'data science','analytics','bandwidth','network','router','5g','wifi','bluetooth','internet',
  // Crypto
  'crypto','cryptocurrency','bitcoin','ethereum','blockchain','btc','eth','altcoin','defi',
  'nft','token','wallet','mining','miner','hash','proof of work','proof of stake','pos','pow',
  'solana','cardano','binance','coinbase','exchange','ledger','metamask','web3','dapp',
  'smart contract','dao','staking','yield farming','liquidity pool','uniswap','aave','compound',
  'satoshi','nakamoto','whitepaper','halving','bull run','bear market','market cap','altseason',
  'cold wallet','hot wallet','seed phrase','private key','public key','block','node','miner fee',
  'gas fee','layer 2','lightning network','polygon','arbitrum','optimism','zk rollup','bridge',
  'stablecoin','usdt','usdc','tether','cbdc','central bank digital currency','ripple','xrp',
  'dogecoin','shiba','meme coin','ico','ido','ipo crypto','nft marketplace','opensea','blur'
];
 
const offTop = [
  "I only answer technology-related questions. Try asking about coding, AI, cybersecurity, gaming, F1 tech, or robotics! 🤖",
  "That's outside my technology domain. I specialize in topics like AI, web development, cybersecurity, and hardware. Ask me something tech-related! 💻",
  "I only answer technology-related questions. I'm here to help with coding, AI research, cybersecurity, F1 technology, robotics, or any tech topic! 🚀"
];
 
const answers = {
  coding:`**Python** leads AI/ML and automation. **TypeScript** is the standard for large-scale web apps. **Rust** dominates systems programming with memory safety — used by Linux and major cloud platforms. **Go** excels in microservices (Google, Cloudflare, Docker).\n\n**2025 recommendations**: Python first → TypeScript for web → Rust for systems.\n\n**Trending tools**: Bun (fast runtime), Vite (build tool), GitHub Copilot (AI coding), Cursor (AI IDE), uv (Python package manager).`,
  ai:`LLMs like **GPT-4o, Gemini Ultra, Claude 3.5, and LLaMA 3** represent the frontier — all supporting multi-modal inputs (text, images, audio, video).\n\n**Key breakthroughs**:\n• Mixture of Experts (MoE) — efficient scaling\n• Retrieval-Augmented Generation (RAG) — knowledge grounding\n• AI Agents — autonomous task execution\n• Diffusion models — image/video/3D generation\n\n**Next frontiers**: Physical AI (robots), AI scientists, quantum-enhanced AI, on-device inference.`,
  f1:`F1 cars use a **1.6L V6 turbo-hybrid producing ~1000hp**. The MGU-K recovers braking energy, MGU-H harvests turbocharger heat.\n\n**Aerodynamics**: Ground effect tunnels generate 60–70% of downforce. DRS opens the rear wing to cut drag on straights.\n\n**Telemetry**: 1,500+ data channels transmitted live at 20Hz — tire temps, brake temps, fuel load, suspension data.\n\n**Design**: Teams run millions of CFD simulations weekly. Modern F1 cars pull up to 6G in corners!`,
  computer:`**CPUs**: AMD Ryzen 9000 (Zen 5) and Intel Core Ultra 200 feature hybrid performance+efficiency core designs.\n\n**GPUs**: NVIDIA RTX 5090 (Blackwell) with AI-powered DLSS 4 Multi-Frame Generation. AMD RX 9000 series competes strongly.\n\n**Storage**: PCIe Gen 5 NVMe SSDs hit 14,000 MB/s. HBM3e used in AI accelerators.\n\n**AI Chips**: NVIDIA H200, AMD MI300X, Apple M4 Ultra — dedicated NPUs for on-device AI inference.\n\nThe CPU+GPU+NPU SoC convergence is the defining hardware trend of 2025!`,
  gaming:`**PC**: DLSS 4 Multi-Frame Generation delivers 4K@240fps on RTX 5090. AMD FSR 4 is a strong alternative.\n\n**Consoles**: PlayStation 5 Pro (RDNA 4, hardware RT). Xbox Series X with Game Pass dominates cloud gaming.\n\n**Cloud**: GeForce NOW and Xbox Cloud stream at 4K/120fps on 5G.\n\n**VR/AR**: PlayStation VR2, Meta Quest 3, Apple Vision Pro converging physical and digital worlds.\n\n**AI in Games**: NPC dialogue via LLMs, procedural generation, AI-assisted level design — transforming the industry!`,
  cyber:`**Zero Trust Architecture**: "Never trust, always verify" — every access request authenticated regardless of network location.\n\n**AI Defense**: SIEM platforms use ML to detect anomalies in real-time. Defenders use the same LLMs as attackers.\n\n**Top Threats 2025**:\n• AI-generated phishing (near-perfect impersonation)\n• Supply chain attacks\n• Ransomware-as-a-Service\n• Deepfake social engineering\n\n**Best Practices**: MFA everywhere, passkeys over passwords, immediate patching, network segmentation, regular pentests.`,
  robotics:`**Humanoid Robots**: Tesla Optimus Gen 2, Boston Dynamics Atlas (electric), Figure 01 — performing real manufacturing tasks using transformer-based vision.\n\n**Foundation Models**: Google DeepMind's RT-2 allows robots to generalize from internet knowledge to physical tasks.\n\n**Industrial**: Cobots from Universal Robots and FANUC work alongside humans with force-torque sensing.\n\n**Drones**: Waymo operates full autonomous robotaxi fleets. Agricultural drones spray with centimeter RTK-GPS precision.\n\nThe next 5 years: robots enter homes for elder care, logistics, and household assistance!`,
  webdev:`**Frontend**: React 19 + Next.js 15 dominate. Svelte 5 and SolidJS offer lighter alternatives.\n\n**Build Tools**: Vite replaced Webpack. Bun and Deno challenge Node.js for runtime/packages.\n\n**Edge Computing**: Cloudflare Workers, Vercel Edge Functions — sub-10ms global response times.\n\n**CSS**: Tailwind v4, container queries, CSS nesting are standard.\n\n**APIs**: REST dominant, but tRPC and GraphQL used for type-safe fetching.\n\n**AI Integration**: Every modern app uses AI — chat, search, recommendations, and content generation via APIs.`,
  hardware:`**OS**: Windows 11 24H2, macOS Sequoia, Ubuntu 24.04 LTS are current flagships.\n\n**Embedded**: RISC-V gaining as open-source ISA alternative to ARM. Used in IoT, automotive ECUs, custom AI chips.\n\n**Mobile**: ARM Cortex-X series and Apple M4 deliver desktop-class performance. Snapdragon 8 Elite features a powerful NPU.\n\n**IoT**: Matter 1.3 standardizes smart home devices. Edge AI enables local inference without cloud latency.\n\n**Quantum**: IBM Heron, Google Willow — error correction milestones being achieved in the NISQ era.`,
 
  crypto:`₿ **Cryptocurrency & Blockchain — Full Guide**\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🔗 **What is Blockchain?**\nA blockchain is a decentralized, distributed ledger of transactions stored across thousands of computers worldwide. No single authority controls it — every transaction is verified by a network of nodes, making it tamper-proof and transparent.\n\n━━━━━━━━━━━━━━━━━━━━━━━\n₿ **Bitcoin (BTC)**\nCreated in 2009 by the anonymous **Satoshi Nakamoto**. It is the first and most valuable cryptocurrency. Bitcoin uses **Proof of Work (PoW)** — miners compete to solve complex math puzzles to add new blocks and earn BTC rewards. Total supply is capped at **21 million BTC** forever. The next **halving** (block reward cut in half) is expected in 2028.\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🔷 **Ethereum (ETH)**\nThe second-largest crypto by market cap. Ethereum introduced **Smart Contracts** — self-executing code that runs on the blockchain without intermediaries. In 2022, Ethereum switched from PoW to **Proof of Stake (PoS)** — "The Merge" — reducing energy usage by ~99.95%. ETH powers the entire **DeFi** and **NFT** ecosystem.\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🏦 **DeFi (Decentralized Finance)**\nDeFi replaces traditional banks with blockchain protocols:\n• **Uniswap** — decentralized exchange (DEX), swap tokens without a bank\n• **Aave / Compound** — borrow and lend crypto with interest\n• **Yield Farming** — earn rewards by providing liquidity to pools\n• **Staking** — lock your crypto to validate transactions, earn rewards\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🖼️ **NFTs (Non-Fungible Tokens)**\nUnique digital assets stored on-chain. Each NFT has a unique ID — unlike BTC/ETH which are interchangeable. Used for digital art, music, gaming items, and real-world asset tokenization. Marketplaces: **OpenSea, Blur, Magic Eden**.\n\n━━━━━━━━━━━━━━━━━━━━━━━\n⚡ **Layer 2 Solutions (Scaling)**\nEthereum's main network is slow (~15 tx/sec) and expensive (gas fees). Layer 2 chains solve this:\n• **Lightning Network** — Bitcoin instant payments\n• **Polygon, Arbitrum, Optimism** — fast, cheap Ethereum transactions\n• **ZK-Rollups** — batch thousands of transactions into one proof\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🔐 **Wallets & Security**\n• **Hot Wallet** (MetaMask, Coinbase Wallet) — connected to internet, convenient but riskier\n• **Cold Wallet** (Ledger, Trezor) — offline hardware device, most secure\n• **Seed Phrase** — 12–24 words that recover your wallet. NEVER share this with anyone!\n• **Private Key** — mathematical proof of ownership. Lose it = lose your crypto forever.\n\n━━━━━━━━━━━━━━━━━━━━━━━\n🪙 **Top Cryptocurrencies 2025**\n• **BTC** — Digital gold, store of value\n• **ETH** — Smart contract platform\n• **SOL** — Fast, low-fee blockchain (Solana)\n• **BNB** — Binance exchange token\n• **XRP** — Fast cross-border payments (Ripple)\n• **ADA** — Research-driven blockchain (Cardano)\n• **USDT/USDC** — Stablecoins pegged to USD\n\n━━━━━━━━━━━━━━━━━━━━━━━\n📊 **Market Cycles**\n• **Bull Market** — prices rising, high optimism\n• **Bear Market** — prices falling, fear and uncertainty\n• **Halving** — Bitcoin's supply cut triggers historical bull runs (2012, 2016, 2020, 2024)\n• **Altseason** — period when altcoins outperform Bitcoin\n\n⚠️ **Important**: Crypto is highly volatile. Always do your own research (DYOR) before investing!`,
};
 
function isTech(t){ const l=t.toLowerCase(); return techKeys.some(k=>l.includes(k)); }
 
function getAnswer(q){
  const l=q.toLowerCase();
  if(/crypto|bitcoin|ethereum|blockchain|btc|eth|defi|nft|altcoin|token|wallet|mining|satoshi|halving|staking|web3|dapp|smart contract|solana|binance|coinbase|ledger|metamask|uniswap|stablecoin|usdt|dogecoin|shiba|layer 2|polygon|arbitrum|bull run|bear market|seed phrase|private key/.test(l)) return answers.crypto;
  if(/f1|formula|aerodynamic|downforce|drs|pit stop|telemetry|mgu/.test(l)) return answers.f1;
  if(/\bai\b|artificial intelligence|machine learning|deep learning|neural|gpt|llm|diffusion|transformer/.test(l)) return answers.ai;
  if(/cyber|security|hack|malware|ransomware|phishing|firewall|vpn|pentest|exploit/.test(l)) return answers.cyber;
  if(/gam(e|ing)|esport|fps|vr|console|playstation|xbox|ray trac/.test(l)) return answers.gaming;
  if(/robot|automat|drone|humanoid|actuator|lidar|servo/.test(l)) return answers.robotics;
  if(/web dev|html|css|react|next\.?js|node|frontend|backend|graphql|deploy/.test(l)) return answers.webdev;
  if(/\bcpu\b|\bgpu\b|processor|ram|ssd|motherboard|overclocking|benchmark/.test(l)) return answers.computer;
  if(/cod(e|ing)|programm|python|javascript|rust|golang|typescript|algorithm/.test(l)) return answers.coding;
  if(/software|hardware|os|operating system|linux|windows|macos|firmware|embedded|iot|quantum/.test(l)) return answers.hardware;
  return `Great technology question! 🔬\n\nI cover these expert domains:\n\n• 🤖 Artificial Intelligence & ML\n• 💻 Programming & Software\n• 🔐 Cybersecurity\n• 🏎️ Formula 1 Technology\n• 🎮 Gaming\n• 🤖 Robotics\n• 🌐 Web Development\n• ⚙️ Computer Hardware & Software\n• ₿ Cryptocurrency & Blockchain\n\nCould you be more specific? I can provide deep expert insights on any of these!`;
}
 
// ══ CHAT ENGINE ════════════════════════════════
let chatHistory = [];
const SKEY = 'twin_chat_v2';
 
function loadHistory(){
  try { chatHistory = JSON.parse(localStorage.getItem(SKEY)||'[]'); renderHistoryPanel(); if(chatHistory.length>0){ rebuildMessages(); } }
  catch(e){ chatHistory=[]; }
}
 
function saveMsg(u,a){
  chatHistory.push({ user:u, ai:a, time:now() });
  try{ localStorage.setItem(SKEY,JSON.stringify(chatHistory)); }catch(e){}
  renderHistoryPanel();
}
 
function now(){ return new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}); }
 
function renderHistoryPanel(){
  const el=document.getElementById('historyList');
  if(!el) return;
  if(!chatHistory.length){ el.innerHTML='<p class="no-hist">No saved chats yet.</p>'; return; }
  el.innerHTML = chatHistory.map((m,i)=>`
    <div class="history-item" onclick="scrollToMsg(${i})">
      <i class="fa-solid fa-message"></i>
      <span>${m.user.substring(0,35)}${m.user.length>35?'...':''}</span>
    </div>`).join('');
}
 
function scrollToMsg(i){
  const rows=document.querySelectorAll('.msg-row.user');
  if(rows[i]) rows[i].scrollIntoView({behavior:'smooth',block:'center'});
}
 
function rebuildMessages(){
  const el=document.getElementById('chatMessages');
  el.innerHTML='';
  addWelcome();
  chatHistory.forEach(m=>{ addBubble('user',m.user,m.time); addBubble('ai',m.ai,m.time); });
}
 
function addWelcome(){
  const el=document.getElementById('chatMessages');
  let firstName = 'there';
  try {
    const u = JSON.parse(localStorage.getItem('twin_user'));
    if(u && u.name) firstName = u.name.split(' ')[0];
  } catch(e){}
  el.innerHTML=`<div class="msg-row ai">
    <div class="msg-av"><i class="fa-solid fa-robot"></i></div>
    <div class="msg-bub">
      <div class="msg-who">Twin AI</div>
      <div class="msg-txt">Hello, <strong>${firstName}</strong>! 👋 I'm <strong>Twin AI</strong> — your technology intelligence assistant.<br/><br/>
        I specialize in:<br/>
        🖥️ Coding &amp; Web Dev &nbsp;|&nbsp; 🤖 AI &amp; Robotics<br/>
        🏎️ F1 Technology &nbsp;|&nbsp; 🔒 Cybersecurity<br/>
        🎮 Gaming &nbsp;|&nbsp; 💻 Hardware &amp; Software<br/>
        ₿ Cryptocurrency &amp; Blockchain<br/><br/>
        What would you like to explore today?</div>
      <div class="msg-time">Just now</div>
    </div></div>`;
}
 
function addBubble(type, text, time){
  const msgs=document.getElementById('chatMessages');
  const div=document.createElement('div');
  div.className=`msg-row ${type}`;
  const icon = type==='ai'?'fa-robot':'fa-user';
  const name = type==='ai'?'Twin AI':'You';
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
    .replace(/`(.*?)`/g,'<code style="background:rgba(255,255,255,0.08);padding:1px 5px;font-family:var(--font-mono);font-size:12px;">$1</code>')
    .replace(/\n/g,'<br/>');
  div.innerHTML=`<div class="msg-av"><i class="fa-solid ${icon}"></i></div>
    <div class="msg-bub">
      <div class="msg-who">${name}</div>
      <div class="msg-txt">${formatted}</div>
      <div class="msg-time">${time||now()}</div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop=msgs.scrollHeight;
  return div;
}
 
function showTyping(){ document.getElementById('typingRow').style.display='flex'; const m=document.getElementById('chatMessages'); m.scrollTop=m.scrollHeight; }
function hideTyping(){ document.getElementById('typingRow').style.display='none'; }
 
async function sendMessage(){
  const input=document.getElementById('chatInput');
  const btn=document.getElementById('sendBtn');
  const text=input.value.trim();
  if(!text||text.length>500) return;
  addBubble('user',text);
  input.value=''; input.style.height='auto';
  document.getElementById('charCount').textContent='0 / 500';
  playSound('send'); btn.disabled=true; showTyping();
  const delay = 800+Math.random()*1200;
  setTimeout(()=>{
    hideTyping();
    const resp = isTech(text) ? getAnswer(text) : offTop[Math.floor(Math.random()*offTop.length)];
    if(isTech(text)) playSound('recv');
    addBubble('ai',resp);
    saveMsg(text,resp);
    btn.disabled=false;
  }, delay);
}
 
function handleKey(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); sendMessage(); } }
 
function autoResize(el){
  el.style.height='auto';
  el.style.height=Math.min(el.scrollHeight,140)+'px';
  const l=el.value.length;
  document.getElementById('charCount').textContent=`${l} / 500`;
  document.getElementById('charCount').style.color = l>450 ? '#ff8080' : '';
}
 
function clearChat(){ const m=document.getElementById('chatMessages'); m.innerHTML=''; addWelcome(); playSound('click'); }
function clearAllHistory(){ chatHistory=[]; localStorage.removeItem(SKEY); renderHistoryPanel(); clearChat(); }
 
function quickAsk(q){
  const input=document.getElementById('chatInput');
  input.value=q; autoResize(input);
  document.getElementById('chatbox').scrollIntoView({behavior:'smooth'});
  setTimeout(()=>sendMessage(), 650);
}
function quickAskFromCard(q){ document.getElementById('chatbox').scrollIntoView({behavior:'smooth'}); setTimeout(()=>quickAsk(q), 750); }
 
function exportChat(){
  if(!chatHistory.length) return;
  const lines=chatHistory.map(m=>`[${m.time}]\nYou: ${m.user}\nTwin AI: ${m.ai}\n`).join('\n---\n\n');
  const blob=new Blob([`TWIN AI — Chat Export\n${'─'.repeat(40)}\n\n${lines}`],{type:'text/plain'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download=`twin-ai-${Date.now()}.txt`; a.click(); playSound('click');
}
 
// ══ AUTH & USER ════════════════════════════════
function loadUser() {
  try {
    const raw = localStorage.getItem('twin_user');
    if (!raw) return;
    const user = JSON.parse(raw);
 
    // Navbar pill
    document.getElementById('userAv').textContent    = user.avatar || user.name.charAt(0).toUpperCase();
    document.getElementById('userName').textContent   = user.name.split(' ')[0];
 
    // Dropdown
    document.getElementById('umAv').textContent    = user.avatar || user.name.charAt(0).toUpperCase();
    document.getElementById('umName').textContent  = user.name;
    document.getElementById('umEmail').textContent = user.email;
 
    // Personalise welcome bubble
    const welcomeTxt = document.querySelector('.msg-txt');
    if (welcomeTxt) {
      welcomeTxt.innerHTML = welcomeTxt.innerHTML.replace(
        "Hello! 👋 I'm",
        `Hello, <strong>${user.name.split(' ')[0]}</strong>! 👋 I'm`
      );
    }
  } catch(e) {}
}
 
function toggleUserMenu() {
  const menu    = document.getElementById('userMenu');
  const chevron = document.getElementById('userChevron');
  const isOpen  = menu.classList.contains('open');
  menu.classList.toggle('open', !isOpen);
  chevron.classList.toggle('open', !isOpen);
}
 
function signOut() {
  localStorage.removeItem('twin_user');
  window.location.href = 'signin.html';
}
 
// Close user menu when clicking outside
document.addEventListener('click', e => {
  const pill = document.getElementById('userPill');
  const menu = document.getElementById('userMenu');
  if (pill && menu && !pill.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove('open');
    document.getElementById('userChevron').classList.remove('open');
  }
});
 
// ══ INIT ═══════════════════════════════════════
document.addEventListener('DOMContentLoaded', ()=>{
  loadUser();
  loadHistory();
 
  // Active nav
  const secs=document.querySelectorAll('section[id]');
  const navAs=document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll',()=>{
    let cur='';
    secs.forEach(s=>{ if(window.scrollY>=s.offsetTop-90) cur=s.id; });
    navAs.forEach(a=>{ a.style.color = a.getAttribute('href')===`#${cur}` ? '#fff' : ''; });
  });
 
  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const t=document.querySelector(this.getAttribute('href'));
      if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
    });
  });
});
 
// Escape closes sidebar
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeSidebar();
  if(e.ctrlKey&&e.key==='k'){
    e.preventDefault();
    document.getElementById('chatbox').scrollIntoView({behavior:'smooth'});
    setTimeout(()=>document.getElementById('chatInput').focus(), 500);
  }
});
 
console.log('%c TWIN AI ','background:#fff;color:#000;font-family:monospace;font-size:16px;font-weight:bold;padding:4px 8px');
console.log('%cTechnology Intelligence — Online','color:#888;font-family:monospace;font-size:11px');