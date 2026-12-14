# Lab 1: 4-Bit Binary Adder-Subtractor (สื่อการสอน & Simulation)

เว็บสื่อการสอนแบบโต้ตอบ (Interactive Simulation) สำหรับปฏิบัติการวงจรดิจิทัล เรื่อง **วงจรบวกและลบเลขฐานสอง 4 บิต (`74LS86N` + `74LS83N`)** ร่วมกับบอร์ดทดลอง **`ET-BASIC I/O V1.0`**

## เนื้อหาในเว็บ (5 บทเรียน)
1. **บทที่ 1 — เลขฐานสอง & 2's Complement:** ตัวจำลองแปลงค่า 1's และ 2's Complement แบบคลิกบิต
2. **บทที่ 2 — Half Adder & Full Adder:** แผนภาพเกตพร้อมเส้นสัญญาณวิ่งและ Truth Table ไฮไลต์อัตโนมัติ
3. **บทที่ 3 — 4-Bit Adder-Subtractor Simulator:** แอนิเมชันวงจรจริง (`74LS86N` + `74LS83N`) พร้อม 7-Segment, Carry Out LED และโหมดเดโมอัตโนมัติ
4. **บทที่ 4 — คู่มือ Pinout & จุดที่พลาดบ่อย:** คลิกดูขา IC `74LS86N` (DIP-14) และ `74LS83N` (DIP-16) พร้อมคำเตือน Pin 5 (+5V) / Pin 12 (GND)
5. **บทที่ 5 — เช็กลิสต์ต่อบอร์ดจริง & ตารางทดสอบ:** ติ๊กถูกทีละเส้น (บันทึกอัตโนมัติในเบราว์เซอร์) และกดดูเฉลยใน Simulator ได้ทันที

## วิธีนำขึ้น GitHub Pages (ฟรี)
1. สร้าง Repository ใหม่บน GitHub (เช่น `digital-lab1-adder-subtractor`)
2. อัปโหลดไฟล์ต่อไปนี้ขึ้น Repository:
   - `index.html`
   - `css/style.css`
   - `js/basics.js`
   - `js/adder4bit.js`
   - `js/wiring.js`
3. ไปที่ **Settings → Pages → Build and deployment**
   - เลือก Source: **Deploy from a branch**
   - เลือก Branch: **`main`** และ Folder: **`/ (root)`** แล้วกด **Save**
4. รอประมาณ 1 นาที จะได้ลิงก์ `https://<username>.github.io/<repo-name>/` พร้อมสร้าง QR Code ให้นักศึกษาเปิดใช้งานในห้องแลปได้ทันที
