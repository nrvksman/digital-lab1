// ==================== SMOOTH STEP NAVIGATION ====================
(function () {
  function goToStep(stepNum) {
    const el = document.getElementById(`step-${stepNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  window.goToStep = goToStep;
})();

// ==================== STEP 1: 2'S COMPLEMENT SIMULATOR ====================
(function () {
  let valB = 5; // 0..15

  const inputWrap = document.getElementById('twos-bits-input');
  const onesWrap = document.getElementById('twos-bits-ones');
  const resWrap = document.getElementById('twos-bits-result');
  const decLabel = document.getElementById('twos-dec');
  const onesLabel = document.getElementById('twos-ones-bin');
  const resLabel = document.getElementById('twos-result-label');

  function bits4(n) {
    return [(n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1];
  }

  function renderTwos() {
    const ones = (~valB) & 0xF;
    const twos = (ones + 1) & 0xF;
    const bArr = bits4(valB);
    const oArr = bits4(ones);
    const tArr = bits4(twos);

    decLabel.textContent = `= ${valB} (${valB.toString(2).padStart(4, '0')})`;
    onesLabel.textContent = ones.toString(2).padStart(4, '0');
    resLabel.textContent = `${twos.toString(2).padStart(4, '0')} (แทนค่า ${valB === 0 ? '0' : '−' + valB})`;

    inputWrap.innerHTML = '';
    onesWrap.innerHTML = '';
    resWrap.innerHTML = '';

    for (let i = 0; i < 4; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bit-cell ${bArr[i] ? 'is-one' : ''}`;
      btn.textContent = bArr[i];
      btn.addEventListener('click', () => {
        valB ^= (1 << (3 - i));
        renderTwos();
      });
      inputWrap.appendChild(btn);

      const c1 = document.createElement('div');
      c1.className = `bit-cell ${oArr[i] ? 'is-one' : ''}`;
      c1.textContent = oArr[i];
      onesWrap.appendChild(c1);

      const c2 = document.createElement('div');
      c2.className = `bit-cell ${tArr[i] ? 'is-one' : ''}`;
      c2.textContent = tArr[i];
      resWrap.appendChild(c2);
    }
  }

  renderTwos();
})();

// ==================== STEP 2: HALF / FULL ADDER SIMULATOR ====================
(function () {
  let mode = 'fa'; // 'ha' or 'fa'
  let A = 0, B = 0, Cin = 0;

  const btnHA = document.getElementById('btn-ha');
  const btnFA = document.getElementById('btn-fa');
  const formulaEl = document.getElementById('adder-formula');
  const swA = document.getElementById('fa-sw-a');
  const swB = document.getElementById('fa-sw-b');
  const swCin = document.getElementById('fa-sw-cin');
  const svg = document.getElementById('fa-svg');
  const explainEl = document.getElementById('fa-explain');
  const table = document.getElementById('fa-truth-table');

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function addWire(parent, d, high) {
    parent.appendChild(svgEl('path', { d, class: 'wire-base' }));
    if (high) parent.appendChild(svgEl('path', { d, class: 'wire-high' }));
  }

  function addGateBox(parent, x, y, w, h, label, active) {
    const rect = svgEl('rect', {
      x, y, width: w, height: h, rx: 7,
      fill: 'var(--surface)',
      stroke: active ? 'var(--danger)' : 'var(--border)',
      'stroke-width': active ? 2 : 1.5
    });
    const text = svgEl('text', {
      x: x + w / 2, y: y + h / 2 + 4,
      'text-anchor': 'middle', 'font-size': 12, 'font-weight': '700',
      fill: active ? 'var(--danger)' : 'var(--text)'
    });
    text.textContent = label;
    parent.append(rect, text);
  }

  function addLed(parent, x, y, label, val) {
    const c = svgEl('circle', {
      cx: x, cy: y, r: 11,
      fill: val ? 'var(--danger)' : 'var(--success)',
      stroke: 'var(--border)', 'stroke-width': 1.5
    });
    const tVal = svgEl('text', {
      x, y: y + 4, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': '700', fill: '#fff'
    });
    tVal.textContent = val;
    const tLbl = svgEl('text', {
      x: x + 18, y: y + 4, 'font-size': 12, 'font-weight': '700', fill: 'var(--text)'
    });
    tLbl.textContent = label;
    parent.append(c, tVal, tLbl);
  }

  function renderAdder() {
    swA.textContent = `A = ${A}`;
    swA.classList.toggle('active', A === 1);
    swB.textContent = `B = ${B}`;
    swB.classList.toggle('active', B === 1);
    swCin.textContent = `Cin = ${Cin}`;
    swCin.classList.toggle('active', Cin === 1);
    swCin.classList.toggle('hidden', mode === 'ha');

    btnHA.classList.toggle('active', mode === 'ha');
    btnFA.classList.toggle('active', mode === 'fa');

    svg.innerHTML = '';
    const wiresG = svgEl('g');
    const gatesG = svgEl('g');
    svg.append(wiresG, gatesG);

    if (mode === 'ha') {
      formulaEl.innerHTML = 'Sum = A ⊕ B &nbsp;|&nbsp; Carry = A · B';
      const sum = A ^ B;
      const carry = A & B;

      // Input badges
      addGateBox(gatesG, 16, 46, 56, 32, `A=${A}`, A === 1);
      addGateBox(gatesG, 16, 146, 56, 32, `B=${B}`, B === 1);

      // Wires
      addWire(wiresG, 'M 72 62 L 210 62', A === 1);
      addWire(wiresG, 'M 120 62 L 120 154 L 210 154', A === 1);
      addWire(wiresG, 'M 72 162 L 150 162 L 150 82 L 210 82', B === 1);
      addWire(wiresG, 'M 150 162 L 150 174 L 210 174', B === 1);

      // Gates
      addGateBox(gatesG, 210, 50, 88, 44, 'XOR (⊕)', sum === 1);
      addGateBox(gatesG, 210, 142, 88, 44, 'AND (·)', carry === 1);

      // Output wires
      addWire(wiresG, 'M 298 72 L 430 72', sum === 1);
      addWire(wiresG, 'M 298 164 L 430 164', carry === 1);

      // Output LEDs
      addLed(gatesG, 444, 72, `Sum = ${sum}`, sum);
      addLed(gatesG, 444, 164, `Carry = ${carry}`, carry);

      explainEl.textContent = `${A} + ${B} = ${A + B}  →  Carry = ${carry}, Sum = ${sum} (ฐานสอง: ${carry}${sum})`;
      renderTruthTableHA(A, B);
    } else {
      formulaEl.innerHTML = 'Sum = A ⊕ B ⊕ Cin &nbsp;|&nbsp; Cout = (A·B) + (Cin·(A⊕B))';
      const axb = A ^ B;
      const sum = axb ^ Cin;
      const ab = A & B;
      const cAxb = Cin & axb;
      const cout = ab | cAxb;

      // Inputs
      addGateBox(gatesG, 12, 26, 62, 30, `A=${A}`, A === 1);
      addGateBox(gatesG, 12, 82, 62, 30, `B=${B}`, B === 1);
      addGateBox(gatesG, 12, 168, 62, 30, `Cin=${Cin}`, Cin === 1);

      // Wires from A, B to XOR1 and AND1
      addWire(wiresG, 'M 74 41 L 146 41', A === 1);
      addWire(wiresG, 'M 100 41 L 100 132 L 146 132', A === 1);
      addWire(wiresG, 'M 74 97 L 116 97 L 116 59 L 146 59', B === 1);
      addWire(wiresG, 'M 116 97 L 116 150 L 146 150', B === 1);

      // XOR1 & AND1
      addGateBox(gatesG, 146, 32, 74, 38, 'XOR 1', axb === 1);
      addGateBox(gatesG, 146, 122, 74, 38, 'AND 1', ab === 1);

      // Wires from XOR1 (axb) & Cin to XOR2 and AND2
      addWire(wiresG, 'M 220 51 L 284 51', axb === 1);
      addWire(wiresG, 'M 248 51 L 248 182 L 284 182', axb === 1);
      addWire(wiresG, 'M 74 183 L 234 183 L 234 69 L 284 69', Cin === 1);
      addWire(wiresG, 'M 234 183 L 234 200 L 284 200', Cin === 1);

      // XOR2 & AND2
      addGateBox(gatesG, 284, 42, 74, 38, 'XOR 2', sum === 1);
      addGateBox(gatesG, 284, 172, 74, 38, 'AND 2', cAxb === 1);

      // Wires to OR gate
      addWire(wiresG, 'M 220 141 L 374 141 L 374 156 L 392 156', ab === 1);
      addWire(wiresG, 'M 358 191 L 374 191 L 374 174 L 392 174', cAxb === 1);

      // OR gate
      addGateBox(gatesG, 392, 146, 56, 38, 'OR', cout === 1);

      // Outputs
      addWire(wiresG, 'M 358 61 L 462 61', sum === 1);
      addWire(wiresG, 'M 448 165 L 462 165', cout === 1);

      addLed(gatesG, 474, 61, 'Sum', sum);
      addLed(gatesG, 474, 165, 'Cout', cout);

      explainEl.textContent = `${A} + ${B} + ${Cin} = ${A + B + Cin}  →  Cout = ${cout}, Sum = ${sum} (ฐานสอง: ${cout}${sum})`;
      renderTruthTableFA(A, B, Cin);
    }
  }

  function renderTruthTableHA(curA, curB) {
    table.querySelector('thead').innerHTML = '<tr><th>A</th><th>B</th><th>Carry</th><th>Sum</th></tr>';
    const tbody = table.querySelector('tbody');
    tbody.innerHTML = '';
    for (let a = 0; a <= 1; a++) {
      for (let b = 0; b <= 1; b++) {
        const tr = document.createElement('tr');
        if (a === curA && b === curB) tr.className = 'row-active';
        tr.innerHTML = `<td>${a}</td><td>${b}</td><td>${a & b}</td><td>${a ^ b}</td>`;
        tbody.appendChild(tr);
      }
    }
  }

  function renderTruthTableFA(curA, curB, curC) {
    table.querySelector('thead').innerHTML = '<tr><th>A</th><th>B</th><th>Cin</th><th>Cout</th><th>Sum</th></tr>';
    const tbody = table.querySelector('tbody');
    tbody.innerHTML = '';
    for (let a = 0; a <= 1; a++) {
      for (let b = 0; b <= 1; b++) {
        for (let c = 0; c <= 1; c++) {
          const total = a + b + c;
          const tr = document.createElement('tr');
          if (a === curA && b === curB && c === curC) tr.className = 'row-active';
          tr.innerHTML = `<td>${a}</td><td>${b}</td><td>${c}</td><td>${total >> 1}</td><td>${total & 1}</td>`;
          tbody.appendChild(tr);
        }
      }
    }
  }

  btnHA.addEventListener('click', () => { mode = 'ha'; renderAdder(); });
  btnFA.addEventListener('click', () => { mode = 'fa'; renderAdder(); });
  swA.addEventListener('click', () => { A ^= 1; renderAdder(); });
  swB.addEventListener('click', () => { B ^= 1; renderAdder(); });
  swCin.addEventListener('click', () => { Cin ^= 1; renderAdder(); });

  renderAdder();
})();
