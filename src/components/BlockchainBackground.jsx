import { useEffect, useRef } from 'react'
import styles from './BlockchainBackground.module.css'

export default function BlockchainBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, animId, t = 0, stackTimer = 0
    let mouse = { x: 0.5, y: 0.5 }

    const GOLD = '#c8a000'
    const RED = '#cc0000'
    const GREEN = '#00cc66'
    const BLUE = '#4488ff'

    function resize() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()

    function hex(n = 8) {
      const c = '0123456789abcdef'
      let s = ''
      for (let i = 0; i < n; i++) s += c[Math.floor(Math.random() * 16)]
      return s
    }
    function rnd(a, b) { return a + Math.random() * (b - a) }

    const OPCODES = [
      'PUSH1','PUSH32','POP','DUP1','DUP2','SWAP1','SWAP2',
      'ADD','MUL','SUB','DIV','MOD','EXP','ADDMOD','MULMOD',
      'LT','GT','EQ','ISZERO','AND','OR','XOR','NOT','SHL','SHR',
      'SHA3','KECCAK256','CALLDATALOAD','CALLDATASIZE','CALLDATACOPY',
      'SLOAD','SSTORE','MLOAD','MSTORE','MSTORE8',
      'JUMP','JUMPI','JUMPDEST','PC','GAS','GASLIMIT','GASPRICE',
      'CALL','STATICCALL','DELEGATECALL','CALLCODE','CREATE','CREATE2',
      'RETURN','REVERT','SELFDESTRUCT','STOP','INVALID',
      'ADDRESS','CALLER','ORIGIN','CALLVALUE','BALANCE','SELFBALANCE',
      'BLOCKHASH','COINBASE','TIMESTAMP','NUMBER','DIFFICULTY','CHAINID',
      'LOG0','LOG1','LOG2','LOG3','LOG4',
      'EXTCODESIZE','EXTCODECOPY','EXTCODEHASH','CODECOPY','CODESIZE',
    ]

    const OPBYTES = [
      '0x60','0x7f','0x50','0x80','0x81','0x90','0x91',
      '0x01','0x02','0x03','0x04','0x06','0x0a','0x08','0x09',
      '0x10','0x11','0x14','0x15','0x16','0x17','0x18','0x19','0x1b','0x1c',
      '0x20','0x20','0x35','0x36','0x37',
      '0x54','0x55','0x51','0x52','0x53',
      '0x56','0x57','0x5b','0x58','0x5a','0x45','0x3a',
      '0xf1','0xfa','0xf4','0xf2','0xf0','0xf5',
      '0xf3','0xfd','0xff','0x00','0xfe',
    ]

    const GAS_COSTS = ['3','3','3','3','3','800','20000','32000','2','5','10','700','2','3','3','3']

    const FORMULAS = [
      "sigma'[a]s = sigma[a]s + v",
      "Y(sigma, T) = sigma'",
      "g' = g - C(sigma,mu,I)",
      'H(mu) = mu_s[0]',
      "mu's[0] = Keccak256(mu_m)",
      'sigma[a]c = KEC(b)',
      'T = (n, p, g, t, v, i)',
      'C_SSTORE(s,m) = G_sset if v!=0',
      "mu'm[mu_s[0]] = mu_s[1]",
      "A's = As U {t}",
      'L(sigma,s,o,g,p,v,i,e,w)',
      'KEC(sigma[a]c) = EMPTY_HASH',
      'D(c,i,s) = {} if i >= |c|',
      "N(sigma,g) = (sigma',g')",
      "f(sigma[s]b >= v) = sigma'",
      "e = e'+1 if CREATE",
      'G_transaction = 21000',
      'G_memory(a) = 3a + a^2/512',
      "mu'_pc = mu_pc + 1",
      'C(sigma,mu,A,I) = G_base',
      'SELFDESTRUCT => As_delta',
      'T_g * T_p >= v',
      'R_sclear = 15000',
      'B = (H, U, T)',
    ]

    const storageSlots = Array.from({ length: 12 }, () => ({
      slot: hex(4),
      val: '0x' + hex(8),
      dirty: Math.random() < 0.3,
    }))

    const evmStack = Array.from({ length: 8 }, (_, i) => '0x' + hex(8 + (i % 2) * 8))
    const bytecodeStream = Array.from({ length: 60 }, () => hex(2))

    const floats = Array.from({ length: 55 }, () => {
      const isOp = Math.random() < 0.45
      const isFm = !isOp && Math.random() < 0.35
      const pool = isOp ? OPCODES : isFm ? FORMULAS : null
      const str = pool ? pool[Math.floor(Math.random() * pool.length)] : '0x' + hex(Math.random() < 0.5 ? 8 : 16)
      return {
        x: Math.random(), y: Math.random(), str,
        vy: 0.00006 + Math.random() * 0.0001,
        alpha: 0.05 + Math.random() * 0.12,
        size: isFm ? 10 : isOp ? 9 : 8,
        color: isFm ? BLUE : isOp ? (Math.random() < 0.15 ? RED : GOLD) : '#334',
        isOp, isFm, timer: Math.random() * 400,
      }
    })

    const BW = 104, BH = 60
    const blocks = Array.from({ length: 5 }, (_, i) => ({
      xi: 0.08 + i * 0.21, yi: 0.52,
      hash: hex(8), prev: null,
      height: 19843 + i,
      txCount: Math.floor(rnd(80, 900)),
      gasUsed: Math.floor(rnd(8e6, 30e6)),
      pulseT: Math.random() * Math.PI * 2,
      confirmed: i < 3,
    }))
    blocks.forEach((b, i) => { if (i > 0) b.prev = blocks[i - 1].hash })

    const peerPositions = [
      [0.06,0.11],[0.20,0.83],[0.40,0.09],[0.55,0.87],
      [0.68,0.10],[0.84,0.80],[0.91,0.28],[0.29,0.42],
    ]
    const peers = peerPositions.map(([xi, yi]) => ({
      xi, yi, label: 'node_' + hex(3),
      pulseT: Math.random() * Math.PI * 2,
      active: Math.random() < 0.75,
      r: 6 + Math.random() * 3,
    }))
    const EDGES = [[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,6],[7,0],[7,3],[7,4]]
    const packets = EDGES.map(([a, b]) => ({
      from: a, to: b, t: Math.random(),
      speed: 0.003 + Math.random() * 0.004,
      color: Math.random() < 0.2 ? RED : GREEN,
    }))

    const merkle = [
      { xi:0.82,yi:0.07,lbl:'root' },
      { xi:0.76,yi:0.17,lbl:'H(AB)' }, { xi:0.88,yi:0.17,lbl:'H(CD)' },
      { xi:0.73,yi:0.27,lbl:'HA' },    { xi:0.79,yi:0.27,lbl:'HB' },
      { xi:0.85,yi:0.27,lbl:'HC' },    { xi:0.91,yi:0.27,lbl:'HD' },
    ]
    const mEdges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]
    const zkSteps = ['pi=(A,B,C)', 'vk*pi=e(A,B)', 'x in L ?', 'VALID']

    function drawGrid() {
      ctx.strokeStyle = 'rgba(200,160,0,0.025)'
      ctx.lineWidth = 0.5
      for (let x = 0; x < W; x += 44) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke() }
      for (let y = 0; y < H; y += 44) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke() }
    }

    function drawFloats() {
      floats.forEach(f => {
        f.timer++; f.y += f.vy
        if (f.y > 1.05) {
          f.y = -0.05; f.x = Math.random()
          if (f.isOp) f.str = OPCODES[Math.floor(Math.random() * OPCODES.length)]
          else if (f.isFm) f.str = FORMULAS[Math.floor(Math.random() * FORMULAS.length)]
          else f.str = '0x' + hex(Math.random() < 0.5 ? 8 : 16)
        }
        if (f.timer % 120 === 0 && f.isOp)
          f.str = OPCODES[Math.floor(Math.random() * OPCODES.length)]
        ctx.globalAlpha = f.alpha
        ctx.fillStyle = f.color
        ctx.font = f.size + 'px monospace'
        ctx.fillText(f.str, f.x * W, f.y * H)
        ctx.globalAlpha = 1
      })
    }

    function drawBlock(b, glow) {
      const px = b.xi*W, py = b.yi*H, x = px-BW/2, y = py-BH/2
      if (glow > 0.3) {
        ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 16*glow
        ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; ctx.strokeRect(x,y,BW,BH); ctx.restore()
      }
      ctx.fillStyle = 'rgba(8,6,0,0.94)'; ctx.fillRect(x,y,BW,BH)
      ctx.strokeStyle = glow > 0.5 ? GOLD : '#2e2400'
      ctx.lineWidth = glow > 0.5 ? 1.5 : 0.7; ctx.strokeRect(x,y,BW,BH)
      ctx.fillStyle = glow > 0.5 ? 'rgba(200,160,0,0.15)' : 'rgba(200,160,0,0.06)'
      ctx.fillRect(x,y,BW,13)
      ctx.fillStyle = glow > 0.5 ? GOLD : '#6a5200'
      ctx.font = 'bold 7px monospace'; ctx.fillText('BLOCK #'+b.height, x+4, y+9)
      ctx.fillStyle = '#444'; ctx.font = '6px monospace'; ctx.fillText('hash', x+4, y+22)
      ctx.fillStyle = GOLD; ctx.font = 'bold 6.5px monospace'; ctx.fillText('0x'+b.hash, x+4, y+30)
      ctx.fillStyle = '#3a3000'; ctx.font = '6px monospace'
      ctx.fillText('prev 0x'+(b.prev||'00000000'), x+4, y+39)
      ctx.fillStyle = '#555'; ctx.font = '6px monospace'
      ctx.fillText(b.txCount+' txs  '+Math.round(b.gasUsed/1e6)+'M gas', x+4, y+49)
      if (b.confirmed) { ctx.fillStyle = GREEN; ctx.font = 'bold 8px monospace'; ctx.fillText('ok', x+BW-16, y+11) }
    }

    function drawChainArrow(a, b) {
      const ax=a.xi*W+BW/2, ay=a.yi*H, bx=b.xi*W-BW/2, by=b.yi*H
      ctx.save(); ctx.strokeStyle='rgba(200,160,0,0.25)'; ctx.lineWidth=1
      ctx.setLineDash([3,4]); ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke()
      ctx.setLineDash([])
      const dx=bx-ax,dy=by-ay,len=Math.sqrt(dx*dx+dy*dy),ux=dx/len,uy=dy/len
      ctx.fillStyle='rgba(200,160,0,0.3)'; ctx.beginPath()
      ctx.moveTo(bx,by); ctx.lineTo(bx-ux*7+uy*4,by-uy*7-ux*4); ctx.lineTo(bx-ux*7-uy*4,by-uy*7+ux*4)
      ctx.fill(); ctx.restore()
    }

    function drawPeers() {
      EDGES.forEach(([a, b]) => {
        ctx.strokeStyle='rgba(200,160,0,0.09)'; ctx.lineWidth=0.6; ctx.setLineDash([2,6])
        ctx.beginPath(); ctx.moveTo(peers[a].xi*W,peers[a].yi*H); ctx.lineTo(peers[b].xi*W,peers[b].yi*H)
        ctx.stroke(); ctx.setLineDash([])
      })
      packets.forEach(pk => {
        pk.t += pk.speed; if (pk.t > 1) pk.t = 0
        const a=peers[pk.from], b=peers[pk.to]
        const x=a.xi*W+(b.xi-a.xi)*W*pk.t, y=a.yi*H+(b.yi-a.yi)*H*pk.t
        ctx.beginPath(); ctx.arc(x,y,2.2,0,Math.PI*2)
        ctx.fillStyle=pk.color; ctx.globalAlpha=0.85; ctx.fill(); ctx.globalAlpha=1
      })
      peers.forEach(p => {
        p.pulseT += 0.02
        const px=p.xi*W, py=p.yi*H, pulse=0.5+0.5*Math.sin(p.pulseT+t*2)
        ctx.beginPath(); ctx.arc(px,py,p.r+4*pulse,0,Math.PI*2)
        ctx.strokeStyle=p.active ? 'rgba(200,160,0,'+(0.12*pulse)+')' : 'rgba(60,50,0,0.08)'
        ctx.lineWidth=1; ctx.stroke()
        ctx.beginPath(); ctx.arc(px,py,p.r,0,Math.PI*2)
        ctx.fillStyle=p.active?'rgba(200,160,0,0.12)':'rgba(15,12,0,0.8)'; ctx.fill()
        ctx.strokeStyle=p.active?GOLD:'#2a2200'; ctx.lineWidth=p.active?1.1:0.5; ctx.stroke()
        ctx.fillStyle=p.active?'#6a5200':'#2a2200'; ctx.font='6px monospace'
        ctx.fillText(p.label, px-16, py+p.r+9)
      })
    }

    function drawMerkle() {
      mEdges.forEach(([a, b]) => {
        ctx.strokeStyle='rgba(200,160,0,0.2)'; ctx.lineWidth=0.7
        ctx.beginPath(); ctx.moveTo(merkle[a].xi*W,merkle[a].yi*H)
        ctx.lineTo(merkle[b].xi*W,merkle[b].yi*H); ctx.stroke()
      })
      merkle.forEach((n, i) => {
        const px=n.xi*W, py=n.yi*H, r=i===0?9:6
        ctx.beginPath(); ctx.arc(px,py,r,0,Math.PI*2)
        ctx.fillStyle=i===0?'rgba(200,160,0,0.13)':'rgba(8,6,0,0.9)'; ctx.fill()
        ctx.strokeStyle=i===0?GOLD:'#2e2400'; ctx.lineWidth=i===0?1.1:0.6; ctx.stroke()
        ctx.fillStyle=i===0?GOLD:'#4a3800'; ctx.font=(i===0?7:6)+'px monospace'
        ctx.textAlign='center'; ctx.fillText(n.lbl,px,py+2.5); ctx.textAlign='left'
      })
      ctx.fillStyle='rgba(200,160,0,0.28)'; ctx.font='6.5px monospace'
      ctx.fillText('merkle root', merkle[0].xi*W-20, merkle[0].yi*H-14)
    }

    function drawEVMStack() {
      const bx=W*0.02, by=H*0.05, bw=138, bh=200
      ctx.fillStyle='rgba(6,5,0,0.88)'; ctx.fillRect(bx,by,bw,bh)
      ctx.strokeStyle='rgba(200,160,0,0.22)'; ctx.lineWidth=0.7; ctx.strokeRect(bx,by,bw,bh)
      ctx.fillStyle='rgba(200,160,0,0.1)'; ctx.fillRect(bx,by,bw,13)
      ctx.fillStyle=GOLD; ctx.font='bold 7px monospace'; ctx.fillText('EVM STACK',bx+5,by+9)
      ctx.fillStyle='#4a3800'; ctx.font='6px monospace'; ctx.fillText('depth: '+evmStack.length,bx+80,by+9)
      evmStack.forEach((v, i) => {
        const iy=by+18+i*22, isTop=i===0
        ctx.fillStyle=isTop?'rgba(200,160,0,0.1)':'rgba(20,15,0,0.5)'; ctx.fillRect(bx+4,iy,bw-8,18)
        ctx.strokeStyle=isTop?'rgba(200,160,0,0.3)':'rgba(50,40,0,0.4)'; ctx.lineWidth=0.5; ctx.strokeRect(bx+4,iy,bw-8,18)
        ctx.fillStyle='#3a2e00'; ctx.font='6px monospace'; ctx.fillText('['+(evmStack.length-1-i)+']',bx+7,iy+12)
        ctx.fillStyle=isTop?GOLD:'#6a5200'; ctx.font=(isTop?'bold ':'')+'7px monospace'
        ctx.fillText(v.slice(0,16),bx+30,iy+12)
      })
    }

    function drawStorage() {
      const bx=W*0.02, by=H*0.68, bw=138, bh=145
      ctx.fillStyle='rgba(6,5,0,0.88)'; ctx.fillRect(bx,by,bw,bh)
      ctx.strokeStyle='rgba(68,136,255,0.2)'; ctx.lineWidth=0.7; ctx.strokeRect(bx,by,bw,bh)
      ctx.fillStyle='rgba(68,136,255,0.08)'; ctx.fillRect(bx,by,bw,13)
      ctx.fillStyle=BLUE; ctx.font='bold 7px monospace'; ctx.fillText('STORAGE  (s[a])',bx+5,by+9)
      storageSlots.slice(0,7).forEach((s, i) => {
        const iy=by+18+i*18
        ctx.fillStyle=s.dirty?'rgba(204,0,0,0.08)':'rgba(20,15,0,0.4)'; ctx.fillRect(bx+4,iy,bw-8,14)
        ctx.fillStyle='#3a3060'; ctx.font='6px monospace'; ctx.fillText('slot[0x'+s.slot+']',bx+7,iy+10)
        ctx.fillStyle=s.dirty?RED:BLUE; ctx.font='6.5px monospace'; ctx.fillText(s.val.slice(0,12),bx+72,iy+10)
        if (s.dirty) { ctx.fillStyle=RED; ctx.font='5px monospace'; ctx.fillText('DIRTY',bx+118,iy+10) }
      })
    }

    function drawOpcodePanel() {
      const bx=W*0.34, by=H*0.75, bw=200, bh=110
      ctx.fillStyle='rgba(6,5,0,0.88)'; ctx.fillRect(bx,by,bw,bh)
      ctx.strokeStyle='rgba(200,160,0,0.18)'; ctx.lineWidth=0.7; ctx.strokeRect(bx,by,bw,bh)
      ctx.fillStyle='rgba(200,160,0,0.08)'; ctx.fillRect(bx,by,bw,13)
      ctx.fillStyle=GOLD; ctx.font='bold 7px monospace'; ctx.fillText('BYTECODE  ->  OPCODES',bx+5,by+9)

      const frame=Math.floor(t*1.2)%bytecodeStream.length
      let cx=bx+5, oy=by+25
      ctx.fillStyle='#2a2200'; ctx.font='6px monospace'; ctx.fillText('raw:',bx+5,oy-6)
      for (let i=0;i<18;i++) {
        const hi=(frame+i)%bytecodeStream.length
        ctx.fillStyle=i===0?GOLD:'#3a2e00'; ctx.font=i===0?'bold 7px monospace':'6px monospace'
        ctx.fillText(bytecodeStream[hi],cx,oy); cx+=14
      }
      const opFrame=Math.floor(t*0.8)%OPCODES.length
      ctx.fillStyle='#2a2200'; ctx.font='6px monospace'; ctx.fillText('op:',bx+5,oy+14)
      let ox2=bx+26
      for (let i=0;i<5;i++) {
        const op=OPCODES[(opFrame+i)%OPCODES.length], active=i===0
        ctx.fillStyle=active?'rgba(200,160,0,0.15)':'rgba(20,15,0,0.5)'
        ctx.fillRect(ox2-2,oy+4,op.length*5.5+4,14)
        ctx.fillStyle=active?GOLD:'#4a3800'; ctx.font=(active?'bold ':'')+'7px monospace'
        ctx.fillText(op,ox2,oy+14)
        ctx.fillStyle='#2a2200'; ctx.font='5.5px monospace'
        ctx.fillText(OPBYTES[(opFrame+i)%OPBYTES.length],ox2,oy+22)
        ox2+=op.length*5.5+10; if(ox2>bx+bw-10)break
      }
      ctx.fillStyle='#2a2200'; ctx.font='6px monospace'; ctx.fillText('gas:',bx+5,oy+38)
      ctx.fillStyle=GREEN; ctx.font='bold 8px monospace'; ctx.fillText(GAS_COSTS[opFrame%GAS_COSTS.length]+' gas',bx+30,oy+38)
      ctx.fillStyle='#2a2200'; ctx.font='6px monospace'; ctx.fillText('PC:',bx+5,oy+52)
      ctx.fillStyle=BLUE; ctx.font='bold 7px monospace'
      ctx.fillText('0x'+Math.floor(t*8%65536).toString(16).padStart(4,'0'),bx+24,oy+52)
      ctx.fillStyle='#2a2200'; ctx.font='6px monospace'; ctx.fillText('GAS:',bx+90,oy+52)
      ctx.fillStyle=GREEN; ctx.font='bold 7px monospace'
      ctx.fillText(String(Math.max(0,Math.floor(3000000-t*4000))),bx+114,oy+52)
    }

    function drawFormulaPanel() {
      const bx=W*0.68, by=H*0.68, bw=200, bh=130
      ctx.fillStyle='rgba(4,4,8,0.9)'; ctx.fillRect(bx,by,bw,bh)
      ctx.strokeStyle='rgba(68,136,255,0.2)'; ctx.lineWidth=0.7; ctx.strokeRect(bx,by,bw,bh)
      ctx.fillStyle='rgba(68,136,255,0.07)'; ctx.fillRect(bx,by,bw,13)
      ctx.fillStyle=BLUE; ctx.font='bold 7px monospace'; ctx.fillText('YELLOW PAPER  (Gavin Wood)',bx+5,by+9)
      const startF=Math.floor(t*0.25)%FORMULAS.length
      for (let i=0;i<7;i++) {
        const f=FORMULAS[(startF+i)%FORMULAS.length], active=i===0||i===3
        if (active) {
          ctx.fillStyle='rgba(68,136,255,'+(0.12+0.06*Math.sin(t+i))+')'
          ctx.fillRect(bx+4,by+16+i*16,bw-8,14)
        }
        ctx.fillStyle=active?BLUE:(i%3===0?'#334488':'#222840')
        ctx.font=active?'bold 7.5px monospace':'7px monospace'
        ctx.fillText(f.slice(0,28),bx+7,by+26+i*16)
      }
    }

    function drawZKP() {
      const bx=W*0.68, by=H*0.06, bw=120, bh=72
      ctx.fillStyle='rgba(4,4,8,0.88)'; ctx.fillRect(bx,by,bw,bh)
      ctx.strokeStyle='rgba(68,136,255,0.18)'; ctx.lineWidth=0.7; ctx.strokeRect(bx,by,bw,bh)
      ctx.fillStyle=BLUE; ctx.font='bold 7px monospace'; ctx.fillText('zk-SNARK',bx+5,by+11)
      zkSteps.forEach((s, i) => {
        const active=Math.floor(t*0.5)%zkSteps.length===i
        ctx.fillStyle=active?GREEN:(i===3?'#336644':'#222840')
        ctx.font=active?'bold 8px monospace':'7px monospace'
        ctx.fillText(s,bx+8,by+23+i*13)
      })
    }

    function drawScanlines() {
      for (let y=0;y<H;y+=3) { ctx.fillStyle='rgba(0,0,0,0.06)'; ctx.fillRect(0,y,W,1) }
    }

    function frame() {
      animId = requestAnimationFrame(frame)
      t += 0.016; stackTimer++
      if (stackTimer%70===0) { evmStack.unshift('0x'+hex(8)); if(evmStack.length>8)evmStack.pop() }
      if (stackTimer%40===0) {
        const i=Math.floor(Math.random()*storageSlots.length)
        storageSlots[i].val='0x'+hex(8); storageSlots[i].dirty=Math.random()<0.4
      }
      ctx.clearRect(0,0,W,H); ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H)
      drawGrid(); drawFloats(); drawPeers()
      for (let i=1;i<blocks.length;i++) drawChainArrow(blocks[i-1],blocks[i])
      blocks.forEach(b => {
        b.pulseT+=0.022
        const g=0.4+0.4*Math.sin(b.pulseT)
        const hov=Math.abs(mouse.x-b.xi)<0.07&&Math.abs(mouse.y-b.yi)<0.07
        drawBlock(b, hov?1:g*0.55)
      })
      drawMerkle(); drawEVMStack(); drawStorage(); drawOpcodePanel(); drawFormulaPanel(); drawZKP(); drawScanlines()
    }

    frame()

    const onMouseMove = e => { mouse.x=e.clientX/W; mouse.y=e.clientY/H }
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}