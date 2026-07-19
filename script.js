const fields = {
  fullName: document.getElementById('full-name'),
  role: document.getElementById('role'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  summary: document.getElementById('summary'),
  experience: document.getElementById('experience'),
  education: document.getElementById('education'),
  skills: document.getElementById('skills'),
};

const preview = {
  name: document.getElementById('p-name'),
  role: document.getElementById('p-role'),
  contact: document.getElementById('p-contact'),
  summary: document.getElementById('p-summary'),
  experience: document.getElementById('p-experience'),
  education: document.getElementById('p-education'),
  skills: document.getElementById('p-skills'),
};

function linesToList(text) {
  return text.split('\n').map(l => l.trim()).filter(l => l !== '');
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function render() {
  preview.name.textContent = fields.fullName.value || 'Seu Nome';
  preview.role.textContent = fields.role.value || 'Cargo desejado';
  preview.contact.textContent = [fields.email.value, fields.phone.value].filter(Boolean).join(' · ');
  preview.summary.textContent = fields.summary.value;

  preview.experience.innerHTML = linesToList(fields.experience.value)
    .map(line => `<li>• ${escapeHtml(line)}</li>`).join('');

  preview.education.innerHTML = linesToList(fields.education.value)
    .map(line => `<li>• ${escapeHtml(line)}</li>`).join('');

  preview.skills.innerHTML = fields.skills.value
    .split(',').map(s => s.trim()).filter(Boolean)
    .map(skill => `<span>${escapeHtml(skill)}</span>`).join('');
}

Object.values(fields).forEach(field => field.addEventListener('input', render));

document.getElementById('print-btn').addEventListener('click', () => window.print());

render();
