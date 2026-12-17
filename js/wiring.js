// ==================== STEP 4: INTERACTIVE PINOUT EXPLORER ====================
(function () {
  const pins7486 = [
    // Left (1..7)
    { num: 1, name: '1A', type: 'ctrl', desc: 'อินพุต XOR 1 → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 2, name: '1B', type: 'in', desc: 'อินพุต XOR 1 → ต่อเข้า Word B บิต 1 (B1 / Input บิต 4)' },
    { num: 3, name: '1Y', type: 'out', desc: "เอาต์พุต B1' → ต่อเข้าขา B1 ของ IC ตัวบวกที่เลือก (74LS83N: 11 / 74LS283N หรือ 74HC283N: 1)" },
    { num: 4, name: '2A', type: 'ctrl', desc: 'อินพุต XOR 2 → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 5, name: '2B', type: 'in', desc: 'อินพุต XOR 2 → ต่อเข้า Word B บิต 2 (B2 / Input บิต 5)' },
    { num: 6, name: '2Y', type: 'out', desc: "เอาต์พุต B2' → ต่อเข้าขา B2 ของ IC ตัวบวกที่เลือก (74LS83N: 7 / 74LS283N หรือ 74HC283N: 4)" },
    { num: 7, name: 'GND', type: 'gnd', desc: 'กราวด์ (GND) → ต่อเข้าขั้ว GND ของบอร์ด ET-BASIC I/O' },
    // Right (8..14)
    { num: 8, name: '3Y', type: 'out', desc: "เอาต์พุต B3' → ต่อเข้าขา B3 ของ IC ตัวบวกที่เลือก (74LS83N: 4 / 74LS283N หรือ 74HC283N: 14)" },
    { num: 9, name: '3A', type: 'ctrl', desc: 'อินพุต XOR 3 → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 10, name: '3B', type: 'in', desc: 'อินพุต XOR 3 → ต่อเข้า Word B บิต 3 (B3 / Input บิต 6)' },
    { num: 11, name: '4Y', type: 'out', desc: "เอาต์พุต B4' → ต่อเข้าขา B4 ของ IC ตัวบวกที่เลือก (74LS83N: 16 / 74LS283N หรือ 74HC283N: 11)" },
    { num: 12, name: '4A', type: 'ctrl', desc: 'อินพุต XOR 4 → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 13, name: '4B', type: 'in', desc: 'อินพุต XOR 4 → ต่อเข้า Word B บิต 4 (B4 / Input บิต 7)' },
    { num: 14, name: 'VCC', type: 'vcc', desc: 'ไฟเลี้ยง +5V → ต่อเข้าขั้ว +5V ของบอร์ด ET-BASIC I/O' }
  ];

  const pins7483 = [
    // Left (1..8)
    { num: 1, name: 'A4', type: 'in', desc: 'Word A บิต 4 (MSB, น้ำหนัก 8) → จาก Input บิต 3' },
    { num: 2, name: 'S3', type: 'out', desc: 'ผลลัพธ์ S3 (น้ำหนัก 4) → เข้า 7-Segment ขา 4' },
    { num: 3, name: 'A3', type: 'in', desc: 'Word A บิต 3 (น้ำหนัก 4) → จาก Input บิต 2' },
    { num: 4, name: 'B3', type: 'in', desc: "รับ B3' → จาก 74LS86N ขา 8 (3Y)" },
    { num: 5, name: 'VCC', type: 'vcc', desc: '⚠️ ไฟเลี้ยง +5V (ไม่ใช่ขา 16!) → ต่อเข้า +5V บนบอร์ด' },
    { num: 6, name: 'S2', type: 'out', desc: 'ผลลัพธ์ S2 (น้ำหนัก 2) → เข้า 7-Segment ขา 2' },
    { num: 7, name: 'B2', type: 'in', desc: "รับ B2' → จาก 74LS86N ขา 6 (2Y)" },
    { num: 8, name: 'A2', type: 'in', desc: 'Word A บิต 2 (น้ำหนัก 2) → จาก Input บิต 1' },
    // Right (9..16)
    { num: 9, name: 'S1', type: 'out', desc: 'ผลลัพธ์ S1 (LSB, น้ำหนัก 1) → เข้า 7-Segment ขา 1' },
    { num: 10, name: 'A1', type: 'in', desc: 'Word A บิต 1 (LSB, น้ำหนัก 1) → จาก Input บิต 0' },
    { num: 11, name: 'B1', type: 'in', desc: "รับ B1' → จาก 74LS86N ขา 3 (1Y)" },
    { num: 12, name: 'GND', type: 'gnd', desc: '⚠️ กราวด์ GND (ไม่ใช่ขา 8!) → ต่อเข้า GND บนบอร์ด' },
    { num: 13, name: 'C0', type: 'ctrl', desc: 'Carry In (C0) → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 14, name: 'C4', type: 'ctrl', desc: 'Carry Out (C4) → ต่อเข้า 4BIT BCD MONITOR ขา 1' },
    { num: 15, name: 'S4', type: 'out', desc: 'ผลลัพธ์ S4 (MSB, น้ำหนัก 8) → เข้า 7-Segment ขา 8' },
    { num: 16, name: 'B4', type: 'in', desc: "รับ B4' → จาก 74LS86N ขา 11 (4Y)" }
  ];

  const pins74283 = [
    // 74LS283 / 74HC283 DIP-16
    { num: 1, name: 'B1', type: 'in', desc: "รับ B1' → จาก 74LS86N ขา 3 (1Y)" },
    { num: 2, name: 'A1', type: 'in', desc: 'Word A บิต 1 (LSB, น้ำหนัก 1) → จาก Input บิต 0' },
    { num: 3, name: 'S1', type: 'out', desc: 'ผลลัพธ์ S1 (LSB, น้ำหนัก 1) → เข้า 7-Segment หลักขวา' },
    { num: 4, name: 'B2', type: 'in', desc: "รับ B2' → จาก 74LS86N ขา 6 (2Y)" },
    { num: 5, name: 'A2', type: 'in', desc: 'Word A บิต 2 (น้ำหนัก 2) → จาก Input บิต 1' },
    { num: 6, name: 'S2', type: 'out', desc: 'ผลลัพธ์ S2 (น้ำหนัก 2) → เข้า 7-Segment หลักขวา' },
    { num: 7, name: 'C0', type: 'ctrl', desc: 'Carry In (C0) → ต่อเข้าสวิตช์ Mode (SLIDE SW0)' },
    { num: 8, name: 'GND', type: 'gnd', desc: '⚠️ กราวด์ GND → ต่อเข้า GND บนบอร์ด' },
    { num: 9, name: 'C4', type: 'ctrl', desc: 'Carry Out (C4) → ต่อเข้า 4BIT BCD MONITOR ขา 1' },
    { num: 10, name: 'S4', type: 'out', desc: 'ผลลัพธ์ S4 (MSB, น้ำหนัก 8) → เข้า 7-Segment หลักซ้าย' },
    { num: 11, name: 'B4', type: 'in', desc: "รับ B4' → จาก 74LS86N ขา 11 (4Y)" },
    { num: 12, name: 'A4', type: 'in', desc: 'Word A บิต 4 (MSB, น้ำหนัก 8) → จาก Input บิต 3' },
    { num: 13, name: 'S3', type: 'out', desc: 'ผลลัพธ์ S3 (น้ำหนัก 4) → เข้า 7-Segment' },
    { num: 14, name: 'B3', type: 'in', desc: "รับ B3' → จาก 74LS86N ขา 8 (3Y)" },
    { num: 15, name: 'A3', type: 'in', desc: 'Word A บิต 3 (น้ำหนัก 4) → จาก Input บิต 2' },
    { num: 16, name: 'VCC', type: 'vcc', desc: 'ไฟเลี้ยง +5V สำหรับ 74LS283 หรือ 2–6V สำหรับ 74HC283 ตาม datasheet' }
  ];

  const colorMap = {
    vcc: '#dc2626',
    gnd: '#334155',
    in: '#2563eb',
    out: '#16a34a',
    ctrl: '#d97706'
  };

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function renderDIP(containerId, infoId, title, pins) {
    const container = document.getElementById(containerId);
    const infoBar = document.getElementById(infoId);
    const half = pins.length / 2;
    const rowH = 28;
    const h = half * rowH + 40;
    const svg = svgEl('svg', { viewBox: `0 0 360 ${h}`, class: 'circuit-svg', style: 'min-width:300px' });

    // IC body
    svg.appendChild(svgEl('rect', {
      x: 110, y: 16, width: 140, height: h - 32, rx: 8,
      fill: '#1e293b', stroke: '#475569', 'stroke-width': 2
    }));
    // Notch
    svg.appendChild(svgEl('path', {
      d: 'M 166 16 A 14 14 0 0 0 194 16',
      fill: 'none', stroke: '#94a3b8', 'stroke-width': 2
    }));
    const icTitle = svgEl('text', {
      x: 180, y: h / 2 + 5, 'text-anchor': 'middle',
      'font-size': 15, 'font-weight': '700', 'font-family': 'JetBrains Mono, monospace',
      fill: '#f8fafc'
    });
    icTitle.textContent = title;
    svg.appendChild(icTitle);

    function drawPin(pin, side, idx) {
      const y = 36 + idx * rowH;
      const g = svgEl('g', { class: 'clickable' });
      const col = colorMap[pin.type];

      if (side === 'left') {
        g.append(
          svgEl('rect', { x: 84, y: y - 9, width: 26, height: 18, rx: 3, fill: col }),
          (() => {
            const t = svgEl('text', { x: 97, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': '700', fill: '#fff', 'font-family': 'JetBrains Mono, monospace' });
            t.textContent = pin.num;
            return t;
          })(),
          (() => {
            const t = svgEl('text', { x: 76, y: y + 4, 'text-anchor': 'end', 'font-size': 12, 'font-weight': '700', fill: 'var(--text)', 'font-family': 'JetBrains Mono, monospace' });
            t.textContent = pin.name;
            return t;
          })()
        );
      } else {
        g.append(
          svgEl('rect', { x: 250, y: y - 9, width: 26, height: 18, rx: 3, fill: col }),
          (() => {
            const t = svgEl('text', { x: 263, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': '700', fill: '#fff', 'font-family': 'JetBrains Mono, monospace' });
            t.textContent = pin.num;
            return t;
          })(),
          (() => {
            const t = svgEl('text', { x: 284, y: y + 4, 'text-anchor': 'start', 'font-size': 12, 'font-weight': '700', fill: 'var(--text)', 'font-family': 'JetBrains Mono, monospace' });
            t.textContent = pin.name;
            return t;
          })()
        );
      }

      const showInfo = () => {
        infoBar.innerHTML = `<strong>Pin ${pin.num} (${pin.name}):</strong> ${pin.desc}`;
      };
      g.addEventListener('click', showInfo);
      g.addEventListener('mouseenter', showInfo);
      svg.appendChild(g);
    }

    // Left pins: 1..half (top to bottom)
    for (let i = 0; i < half; i++) drawPin(pins[i], 'left', i);
    // Right pins: pins.length down to half+1 (top to bottom)
    for (let i = 0; i < half; i++) drawPin(pins[pins.length - 1 - i], 'right', i);

    container.innerHTML = '';
    container.appendChild(svg);
  }

  renderDIP('pinout-7486', 'pin-info-7486', '74LS86N', pins7486);
  renderDIP('pinout-7483', 'pin-info-7483', '74LS83N', pins7483);

  document.querySelectorAll('.pinout-adder-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const is83 = btn.dataset.adder === '7483';
      const isHC = btn.dataset.adder === '74283hc';
      const name = is83 ? '74LS83N' : (isHC ? '74HC283N' : '74LS283N');
      document.querySelectorAll('.pinout-adder-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('pinout-adder-title').textContent = `IC2: ${name} (DIP-16)`;
      document.getElementById('pinout-adder-pill').textContent = is83
        ? 'ระวัง Pin 5 (+5V) / 12 (GND)'
        : 'Pin 16 (VCC) / 8 (GND)';
      document.getElementById('pin-info-7483').textContent = 'คลิกที่ขาใดก็ได้เพื่อดูรายละเอียดการต่อสาย';
      renderDIP('pinout-7483', 'pin-info-7483', name, is83 ? pins7483 : pins74283);

      const warningTitle = document.getElementById('adder-power-warning-title');
      const warningText = document.getElementById('adder-power-warning-text');
      if (warningTitle && warningText) {
        warningTitle.textContent = is83 ? '74LS83N ใช้ Pin 5 & 12!' : `${name} ใช้ Pin 16 & 8!`;
        warningText.innerHTML = is83
          ? 'ขาไฟเลี้ยงของ <code>74LS83N</code> คือ <strong>Pin 5 = +5V</strong> และ <strong>Pin 12 = GND</strong> เช็กก่อนเปิดสวิตช์ไฟทุกครั้ง!'
          : `ขาไฟเลี้ยงของ <code>${name}</code> คือ <strong>Pin 16 = VCC/VCC5</strong> และ <strong>Pin 8 = GND</strong>. 74HC283 ใช้ระดับไฟเลี้ยงตาม datasheet ห้ามต่อ 74LS83 ผิดรุ่น`;
      }
      document.dispatchEvent(new CustomEvent('lab1-adder-change', { detail: { type: btn.dataset.adder } }));
    });
  });
})();

// ==================== STEP 5: WIRING CHECKLIST & TEST CASES ====================
(function () {
  let selectedAdder = '7483';

  function getChecklistData() {
    const is83 = selectedAdder === '7483';
    const name = is83 ? '74LS83N' : (selectedAdder === '74283hc' ? '74HC283N' : '74LS283N');
    const p = is83
      ? { vcc: 5, gnd: 12, c0: 13, b1: 11, b2: 7, b3: 4, b4: 16, a1: 10, a2: 8, a3: 3, a4: 1, s1: 9, s2: 6, s3: 2, s4: 15, c4: 14 }
      : { vcc: 16, gnd: 8, c0: 7, b1: 1, b2: 4, b3: 14, b4: 11, a1: 2, a2: 5, a3: 15, a4: 12, s1: 3, s2: 6, s3: 13, s4: 10, c4: 9 };
    const power = is83 ? '+5V' : (selectedAdder === '74283hc' ? 'VCC ตาม datasheet (ปกติ 5V ใน Lab)' : '+5V');
    return [
    {
      title: 'ขั้นที่ 1: ต่อไฟเลี้ยง IC (+5V / GND)',
      items: [
        { id: 'w1', text: 'ดึง +5V และ GND จากบอร์ด ET-BASIC I/O มาที่รางไฟ Breadboard' },
        { id: 'w2', text: '74LS86N: ต่อ Pin 14 → +5V และ Pin 7 → GND' },
        { id: 'w3', text: `${name}: ต่อ Pin ${p.vcc} → ${power} และ Pin ${p.gnd} → GND (เช็กซ้ำ 2 รอบ!)` }
      ]
    },
    {
      title: 'ขั้นที่ 2: ต่อสวิตช์เลือกโหมด Mode (SLIDE SW0)',
      items: [
        { id: 'w4', text: 'SLIDE SW0 → 74LS86N ขา 1, 4, 9, 12 (อินพุต A ของ XOR ทั้ง 4 ตัว)' },
        { id: 'w5', text: `SLIDE SW0 → ${name} ขา ${p.c0} (C0 / Carry In)` },
        { id: 'w6', text: '(เสริม) SLIDE SW0 → 4BIT BCD MONITOR ขา 2 (ดูสถานะ บวก/ลบ)' }
      ]
    },
    {
      title: `ขั้นที่ 3: ต่อ Word B ผ่าน 74LS86N เข้า ${name}`,
      items: [
        { id: 'w7', text: `B1 (Input บิต 4) → 74LS86N ขา 2 | ขา 3 → ${name} ขา ${p.b1} (B1)` },
        { id: 'w8', text: `B2 (Input บิต 5) → 74LS86N ขา 5 | ขา 6 → ${name} ขา ${p.b2} (B2)` },
        { id: 'w9', text: `B3 (Input บิต 6) → 74LS86N ขา 10 | ขา 8 → ${name} ขา ${p.b3} (B3)` },
        { id: 'w10', text: `B4 (Input บิต 7) → 74LS86N ขา 13 | ขา 11 → ${name} ขา ${p.b4} (B4)` }
      ]
    },
    {
      title: `ขั้นที่ 4: ต่อ Word A ตรงเข้า ${name}`,
      items: [
        { id: 'w11', text: `A1 (Input บิต 0) → ${name} ขา ${p.a1} (A1)` },
        { id: 'w12', text: `A2 (Input บิต 1) → ${name} ขา ${p.a2} (A2)` },
        { id: 'w13', text: `A3 (Input บิต 2) → ${name} ขา ${p.a3} (A3)` },
        { id: 'w14', text: `A4 (Input บิต 3) → ${name} ขา ${p.a4} (A4)` }
      ]
    },
    {
      title: 'ขั้นที่ 5: ต่อเอาต์พุต Result & Carry Out เข้าบอร์ด',
      items: [
        { id: 'w15', text: `${name} ขา ${p.s1} (S1) → 7-Segment หลักขวา ขา 1 (และ LED บิต 0)` },
        { id: 'w16', text: `${name} ขา ${p.s2} (S2) → 7-Segment หลักขวา ขา 2 (และ LED บิต 1)` },
        { id: 'w17', text: `${name} ขา ${p.s3} (S3) → 7-Segment หลักขวา ขา 4 (และ LED บิต 2)` },
        { id: 'w18', text: `${name} ขา ${p.s4} (S4) → 7-Segment หลักขวา ขา 8 (และ LED บิต 3)` },
        { id: 'w19', text: `${name} ขา ${p.c4} (C4) → 4BIT BCD MONITOR ขา 1 (Carry Out)` }
      ]
    }
    ];
  }

  const STORAGE_KEY = 'lab1_wiring_checklist_v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (_) {}

  const container = document.getElementById('wiring-checklist');
  const progressText = document.getElementById('checklist-progress-text');
  const progressBar = document.getElementById('checklist-progress-bar');

  function getTotalItems() {
    return getChecklistData().reduce((acc, g) => acc + g.items.length, 0);
  }

  function updateProgress() {
    const done = Object.values(saved).filter(Boolean).length;
    const totalItems = getTotalItems();
    progressText.textContent = `ต่อเสร็จแล้ว ${done} / ${totalItems} รายการ`;
    progressBar.style.width = `${Math.round((done / totalItems) * 100)}%`;
  }

  function renderChecklist() {
    container.innerHTML = '';
    const checklistData = getChecklistData();
    checklistData.forEach(group => {
      const box = document.createElement('div');
      box.className = 'check-group';
      const h4 = document.createElement('h4');
      h4.textContent = group.title;
      box.appendChild(h4);

      group.items.forEach(item => {
        const label = document.createElement('label');
        label.className = `check-item ${saved[item.id] ? 'checked' : ''}`;
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!saved[item.id];
        cb.addEventListener('change', () => {
          saved[item.id] = cb.checked;
          label.classList.toggle('checked', cb.checked);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
          updateProgress();
        });
        const span = document.createElement('span');
        span.textContent = item.text;
        label.append(cb, span);
        box.appendChild(label);
      });

      container.appendChild(box);
    });
    updateProgress();
  }

  document.getElementById('btn-reset-checklist').addEventListener('click', () => {
    saved = {};
    localStorage.removeItem(STORAGE_KEY);
    renderChecklist();
  });

  renderChecklist();

  document.querySelectorAll('.wiring-adder-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pinoutBtn = document.querySelector(`.pinout-adder-btn[data-adder="${btn.dataset.adder}"]`);
      if (pinoutBtn) pinoutBtn.click();
    });
  });

  document.addEventListener('lab1-adder-change', (event) => {
    selectedAdder = event.detail.type;
    document.querySelectorAll('.wiring-adder-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.adder === selectedAdder);
    });
    const name = selectedAdder === '7483'
      ? '74LS83N'
      : (selectedAdder === '74283hc' ? '74HC283N' : '74LS283N');
    const bomName = document.getElementById('hardware-adder-name');
    if (bomName) bomName.textContent = name;
    renderChecklist();
  });

  // Lab Test Cases Table
  const testCases = [
    { no: 1, M: 0, A: 3, B: 5, S: '1000', seg: '8', C4: 0, note: '3 + 5 = 8' },
    { no: 2, M: 0, A: 9, B: 8, S: '0001', seg: '1', C4: 1, note: '9 + 8 = 17 (16 + 1)' },
    { no: 3, M: 1, A: 7, B: 3, S: '0100', seg: '4', C4: 1, note: '7 − 3 = +4 (C4=1 ค่าบวก)' },
    { no: 4, M: 1, A: 5, B: 5, S: '0000', seg: '0', C4: 1, note: '5 − 5 = 0' },
    { no: 5, M: 1, A: 3, B: 5, S: '1110', seg: 'E (ติดลบ)', C4: 0, note: "3 − 5 = −2 (2's Comp: 1110)" }
  ];

  const tbody = document.getElementById('lab-test-tbody');

  function renderTests() {
    tbody.innerHTML = '';
    testCases.forEach(tc => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${tc.no}</td>
        <td><strong>${tc.M === 0 ? '0 (บวก)' : '1 (ลบ)'}</strong></td>
        <td class="mono-bold">${tc.A} (${tc.A.toString(2).padStart(4, '0')})</td>
        <td class="mono-bold">${tc.B} (${tc.B.toString(2).padStart(4, '0')})</td>
        <td class="mono-accent">${tc.S}</td>
        <td class="mono-bold">${tc.seg}</td>
        <td class="mono-bold">${tc.C4}</td>
        <td>${tc.note}</td>
        <td><button class="nb-btn nb-btn-white nb-btn-xs try-sim-btn">ดูใน Sim</button></td>
      `;
      tr.querySelector('.try-sim-btn').addEventListener('click', () => {
        if (window.loadSim4Case) window.loadSim4Case(tc.A, tc.B, tc.M);
      });
      tbody.appendChild(tr);
    });
  }

  renderTests();
})();
