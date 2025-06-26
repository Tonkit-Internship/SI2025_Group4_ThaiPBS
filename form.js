// 1. เก็บขั้นตอนปัจจุบัน
let currentStep = 1;

// 2. ฟังก์ชันแสดงหน้าที่ต้องการ
function showStep(step) {
  // ซ่อนทุก step ก่อน
  document.querySelectorAll('.step').forEach(div => div.classList.remove('active'));

  // แสดง step ที่ต้องการ
  document.querySelector('.step' + step).classList.add('active');

  // จัดการแสดง/ซ่อนปุ่ม
  const submitBtn = document.querySelector('button[type=submit]');
  const nextBtn = document.querySelector('button[onclick=\"nextStep()\"]');

  if (step === 6) {
    submitBtn.style.display = 'inline';
    nextBtn.style.display = 'none';
  } else {
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'inline';
  }
}

// 3. ปุ่ม 'ถัดไป' พร้อมตรวจสอบข้อมูลก่อนข้าม
function nextStep() {
  if (!validateCurrentStep()) return;
  if (currentStep < 6) currentStep++;
  showStep(currentStep);
}

// 4. ปุ่ม 'กลับ'
function prevStep() {
  if (currentStep > 1) currentStep--;
  showStep(currentStep);
}

// 5. ตรวจสอบช่องที่จำเป็นใน step ปัจจุบัน
function validateCurrentStep() {
  const current = document.querySelector('.step' + currentStep);
  const inputs = current.querySelectorAll('input, select, textarea');

  for (let input of inputs) {
    if (input.hasAttribute('required') && !input.value.trim()) {
      alert('กรุณากรอก: ' + (input.labels?.[0]?.innerText || input.name));
      input.focus();
      return false;
    }
  }

  return true;
}

// 6. เมื่อผู้ใช้กด 'ส่งข้อมูล'
function handleSubmit(e) {
  e.preventDefault();
  alert('ส่งข้อมูลเรียบร้อย!');
}
