// ==================== STEP 3: 4-BIT ADDER-SUBTRACTOR SIMULATOR ====================
(function () {
  let state = { A: 3, B: 5, M: 0 };
  let selectedIC = '7483';
  let demoRunning = false;
  let demoIdx = 0;
  let demoTimer = null;

  const presets = {
    add1: { A: 3, B: 5, M: 0 },
    add2: { A: 9, B: 8, M: 0 },
    sub1: { A: 7, B: 3, M: 1 },
    sub0: { A: 5, B: 5, M: 1 },
    sub2: { A: 3, B: 5, M: 1 }
  };
  const demoSeq = [presets.add1, presets.add2, presets.sub1, presets.sub0, presets.sub2];

  const segMap = {
    0: [1,1,1,1,1,1,0], 1: [0,1,1,0,0,0,0], 2: [1,1,0,1,1,0,1], 3: [1,1,1,1,0,0,1],
    4: [0,1,1,0,0,1,1], 5: [1,0,1,1,0,1,1], 6: [1,0,1,1,1,1,1], 7: [1,1,1,0,0,0,0],
    8: [1,1,1,1,1,1,1], 9: [1,1,1,1,0,1,1], 10:[1,1,1,0,1,1,1], 11:[0,0,1,1,1,1,1],
    12:[1,0,0,1,1,1,0], 13:[0,1,1,1,1,0,1], 14:[1,0,0,1,1,1,1], 15:[1,0,0,0,1,1,1]
  };
  const segIds = ['s4-seg-a','s4-seg-b','s4-seg-c','s4-seg-d','s4-seg-e','s4-seg-f','s4-seg-g'];

  function bits4(n) { return [(n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1]; }
  function binStr(n) { return n.toString(2).padStart(4, '0'); }
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function render() {
    const { A, B, M } = state;
    const icName = selectedIC === '7483'
      ? '74LS83N'
      : (selectedIC === '74283hc' ? '74HC283N' : '74LS283N');
    const powerText = selectedIC === '7483'
      ? ['Pin 5 = +5V', 'Pin 12 = GND']
      : ['Pin 16 = VCC', 'Pin 8 = GND'];
    document.getElementById('sim4-adder-name').textContent = icName;
    document.getElementById('sim4-adder-power1').textContent = powerText[0];
    document.getElementById('sim4-adder-power2').textContent = powerText[1];
    document.getElementById('sim4-ic2-title').textContent = `IC2: ${icName} (4-Bit Adder)`;
    const aBits = bits4(A);
    const bBits = bits4(B);
    const bpBits = bBits.map(b => b ^ M);
    const Bp = (bpBits[0] << 3) | (bpBits[1] << 2) | (bpBits[2] << 1) | bpBits[3];
    const total = A + Bp + M;
    const S = total & 0xF;
    const C4 = (total >> 4) & 1;
    const sBits = bits4(S);

    // Mode button & SVG mode box
    const modeBtn = document.getElementById('sim4-mode-btn');
    modeBtn.textContent = M === 0 ? 'โหมด: บวก (M=0)' : 'โหมด: ลบ (M=1)';
    modeBtn.classList.toggle('is-sub', M === 1);

    const modeText = document.getElementById('sim4-mode-text');
    modeText.textContent = M === 0 ? 'M = 0 (ADD +)' : 'M = 1 (SUB −)';
    modeText.setAttribute('fill', '#000000');
    const modeRect = document.getElementById('sim4-mode-rect');
    modeRect.setAttribute('fill', M === 0 ? '#b7c6c2' : '#ffe17c');
    modeRect.setAttribute('stroke', '#000000');

    document.getElementById('sim4-a-dec').textContent = `= ${A}`;
    document.getElementById('sim4-b-dec').textContent = `= ${B}`;

    // Switches A & B
    const swA = document.getElementById('sim4-sw-a');
    const swB = document.getElementById('sim4-sw-b');
    swA.innerHTML = '';
    swB.innerHTML = '';

    const aYs = [64, 84, 104, 124];
    const bYs = [182, 202, 222, 242];

    for (let i = 0; i < 4; i++) {
      const bitNum = 4 - i;

      // A switch
      const gA = svgEl('g', { class: 'clickable' });
      gA.append(
        svgEl('rect', {
          x: 20, y: aYs[i] - 9, width: 112, height: 17, rx: 4,
          fill: aBits[i] ? 'var(--danger)' : 'var(--bg-subtle)',
          'fill-opacity': aBits[i] ? '0.18' : '1',
          stroke: aBits[i] ? 'var(--danger)' : 'var(--border)', 'stroke-width': 1.1
        }),
        (() => {
          const t = svgEl('text', { x: 30, y: aYs[i] + 4, 'font-size': 12, 'font-family': 'JetBrains Mono, monospace', fill: 'var(--text)' });
          t.textContent = `A${bitNum}`;
          return t;
        })(),
        (() => {
          const t = svgEl('text', {
            x: 122, y: aYs[i] + 4, 'text-anchor': 'end', 'font-size': 12, 'font-weight': '700',
            'font-family': 'JetBrains Mono, monospace',
            fill: aBits[i] ? 'var(--danger)' : 'var(--text-muted)'
          });
          t.textContent = aBits[i];
          return t;
        })()
      );
      gA.addEventListener('click', () => { stopDemo(); state.A ^= (1 << (3 - i)); render(); });
      swA.appendChild(gA);

      // B switch
      const gB = svgEl('g', { class: 'clickable' });
      gB.append(
        svgEl('rect', {
          x: 20, y: bYs[i] - 9, width: 112, height: 17, rx: 4,
          fill: bBits[i] ? 'var(--danger)' : 'var(--bg-subtle)',
          'fill-opacity': bBits[i] ? '0.18' : '1',
          stroke: bBits[i] ? 'var(--danger)' : 'var(--border)', 'stroke-width': 1.1
        }),
        (() => {
          const t = svgEl('text', { x: 30, y: bYs[i] + 4, 'font-size': 12, 'font-family': 'JetBrains Mono, monospace', fill: 'var(--text)' });
          t.textContent = `B${bitNum}`;
          return t;
        })(),
        (() => {
          const t = svgEl('text', {
            x: 122, y: bYs[i] + 4, 'text-anchor': 'end', 'font-size': 12, 'font-weight': '700',
            'font-family': 'JetBrains Mono, monospace',
            fill: bBits[i] ? 'var(--danger)' : 'var(--text-muted)'
          });
          t.textContent = bBits[i];
          return t;
        })()
      );
      gB.addEventListener('click', () => { stopDemo(); state.B ^= (1 << (3 - i)); render(); });
      swB.appendChild(gB);
    }

    // XOR gates
    const xorG = document.getElementById('sim4-xors');
    xorG.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const y = bYs[i];
      const bitNum = 4 - i;
      xorG.append(
        svgEl('rect', {
          x: 236, y: y - 9, width: 98, height: 17, rx: 4,
          fill: M ? 'var(--warning)' : 'var(--bg-subtle)',
          'fill-opacity': M ? '0.16' : '1',
          stroke: bpBits[i] ? 'var(--danger)' : 'var(--border)', 'stroke-width': 1.1
        }),
        (() => {
          const t = svgEl('text', {
            x: 285, y: y + 4, 'text-anchor': 'middle', 'font-size': 12,
            'font-family': 'JetBrains Mono, monospace', 'font-weight': '700',
            fill: bpBits[i] ? 'var(--danger)' : 'var(--text)'
          });
          t.textContent = `⊕ → B${bitNum}'=${bpBits[i]}`;
          return t;
        })()
      );
    }

    // Animated Wires
    const wires = document.getElementById('sim4-wires');
    wires.innerHTML = '';
    function addWire(d, isHigh, isMode = false) {
      wires.appendChild(svgEl('path', { d, class: 'wire-base' }));
      if (isHigh) wires.appendChild(svgEl('path', { d, class: isMode ? 'wire-mode-high' : 'wire-high' }));
    }

    for (let i = 0; i < 4; i++) {
      addWire(`M 144 ${aYs[i]} L 408 ${aYs[i]}`, aBits[i] === 1);
      addWire(`M 144 ${bYs[i]} L 236 ${bYs[i]}`, bBits[i] === 1);
      addWire(`M 334 ${bYs[i]} L 408 ${bYs[i]}`, bpBits[i] === 1);
    }

    addWire('M 144 292 L 285 292 L 285 270', M === 1, true);
    addWire('M 285 292 L 480 292 L 480 286', M === 1, true);
    addWire('M 480 292 L 606 292', M === 1, true);

    const sYs = [88, 110, 132, 154];
    for (let i = 0; i < 4; i++) {
      addWire(`M 552 ${sYs[i]} L 606 ${sYs[i]}`, sBits[i] === 1);
    }
    addWire('M 552 256 L 606 256', C4 === 1);

    // Internal adder labels
    document.getElementById('sim4-eq1').textContent = `A  = ${binStr(A)}`;
    document.getElementById('sim4-eq2').textContent = `B' = ${binStr(Bp)}`;
    document.getElementById('sim4-eq3').textContent = `C0 = ${M}`;
    document.getElementById('sim4-eq4').textContent = `S  = ${binStr(S)}`;
    document.getElementById('sim4-eq5').textContent = `C4 = ${C4}`;

    // 7-Segment
    const pattern = segMap[S];
    segIds.forEach((id, idx) => {
      document.getElementById(id).setAttribute('class', pattern[idx] ? 'seg-on' : 'seg-off');
    });

    // Output binary LEDs
    const outLeds = document.getElementById('sim4-out-leds');
    outLeds.innerHTML = '';
    const ledXs = [639, 671, 703, 735];
    for (let i = 0; i < 4; i++) {
      outLeds.append(
        svgEl('circle', {
          cx: ledXs[i], cy: 207, r: 10,
          fill: sBits[i] ? 'var(--danger)' : 'var(--success)',
          stroke: 'var(--border)', 'stroke-width': 1.5
        }),
        (() => {
          const t = svgEl('text', {
            x: ledXs[i], y: 211, 'text-anchor': 'middle', 'font-size': 12,
            'font-weight': '700', fill: '#fff'
          });
          t.textContent = sBits[i];
          return t;
        })()
      );
    }

    // C4 & Mode LEDs
    document.getElementById('sim4-led-c4').setAttribute('fill', C4 ? 'var(--danger)' : 'var(--success)');
    document.getElementById('sim4-lbl-c4').textContent = M === 0
      ? (C4 ? 'C4 = 1 (มีตัวทด +16)' : 'C4 = 0 (ไม่มีทด)')
      : (C4 ? 'C4 = 1 (ค่าบวก/ศูนย์)' : 'C4 = 0 (ค่าติดลบ!)');

    document.getElementById('sim4-led-m').setAttribute('fill', M ? 'var(--danger)' : 'var(--success)');
    document.getElementById('sim4-lbl-m').textContent = M ? 'Mode: ลบ (−)' : 'Mode: บวก (+)';

    // Bottom status bar
    const mathEl = document.getElementById('sim4-math');
    const noteEl = document.getElementById('sim4-note');
    if (M === 0) {
      mathEl.textContent = `${A} + ${B} = ${A + B}  (S=${binStr(S)}, C4=${C4})`;
      noteEl.textContent = C4
        ? `ผลรวมเกิน 15: 7-Segment แสดง ${S} และไฟ Carry Out (C4) ติด (+16)`
        : `โหมดบวก: XOR ส่งผ่าน B ปกติ และ C0 = 0`;
    } else {
      const diff = A - B;
      mathEl.textContent = `${A} − ${B} = ${diff}  (S=${binStr(S)}, C4=${C4})`;
      noteEl.textContent = C4
        ? `ผลลัพธ์เป็นบวก/ศูนย์: อ่านค่า ${diff} จาก 7-Segment ได้ทันที`
        : `ผลลัพธ์ติดลบ: C4=0, ค่า ${binStr(S)} คือ ${diff} ในรูป 2's Complement`;
    }
  }

  function stopDemo() {
    if (!demoRunning) return;
    demoRunning = false;
    clearInterval(demoTimer);
    document.getElementById('sim4-demo-btn').textContent = '▶ เล่นเดโมอัตโนมัติ';
  }

  function startDemo() {
    demoRunning = true;
    document.getElementById('sim4-demo-btn').textContent = '⏸ หยุดเดโม';
    clearInterval(demoTimer);
    demoTimer = setInterval(() => {
      demoIdx = (demoIdx + 1) % demoSeq.length;
      state = { ...demoSeq[demoIdx] };
      render();
    }, 3000);
  }

  document.getElementById('sim4-mode-btn').addEventListener('click', () => { stopDemo(); state.M ^= 1; render(); });
  document.getElementById('sim4-mode-box').addEventListener('click', () => { stopDemo(); state.M ^= 1; render(); });
  document.getElementById('sim4-demo-btn').addEventListener('click', () => { demoRunning ? stopDemo() : startDemo(); });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stopDemo();
      state = { ...presets[btn.dataset.preset] };
      render();
    });
  });

  document.querySelectorAll('.sim4-ic-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedIC = btn.dataset.ic;
      document.querySelectorAll('.sim4-ic-btn').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // Expose helper so Step 5 test table can load any test case directly
  window.loadSim4Case = function (A, B, M) {
    stopDemo();
    state = { A, B, M };
    render();
    window.goToStep(3);
  };

  render();
})();
