// Prompt generator logic
document.addEventListener('DOMContentLoaded', () => {
  const cameraSelect = document.getElementById('cameraSelect');
  const styleCheckboxes = document.querySelectorAll('#styles input[type="checkbox"]');
  const customInput = document.getElementById('customInput');
  const generateButton = document.getElementById('generateButton');
  const promptOutput = document.getElementById('promptOutput');
  const photoUpload = document.getElementById('photoUpload');
  const photoPreview = document.getElementById('photoPreview');

  function pickRandom(arr, num) {
    const t = arr.slice(); const out = [];
    for (let i=0;i<num && t.length;i++) { out.push(t.splice(Math.floor(Math.random()*t.length),1)[0]); }
    return out;
  }

  photoUpload.addEventListener('change', () => {
    photoPreview.innerHTML = '';
    const file = photoUpload.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Uploaded reference preview';
      photoPreview.appendChild(img);
    };
    r.readAsDataURL(file);
  });

  function generatePrompt() {
    const cameraValue = cameraSelect.value;
    const cameraText = cameraSelect.options[cameraSelect.selectedIndex].text;
    let details = '';
    const dash = cameraText.indexOf('—');
    if (dash !== -1) details = cameraText.slice(dash+1).trim();

    const selected = [];
    styleCheckboxes.forEach(cb => cb.checked && selected.push({name: cb.value, desc: cb.dataset.desc}));
    const styleNames = selected.map(s => s.name);
    const styleDescs = selected.map(s => s.desc);

    const adjectives = ['cinematic','dramatic','surreal','vivid','moody','epic','dreamlike','atmospheric','stylised','evocative'];
    const chosenAdj = pickRandom(adjectives, 2);

    const custom = (customInput.value || '').trim();

    let prompt = `Rendered in ultra‑sharp 8K (7680×4320), this ${chosenAdj.join(' and ')} scene is captured with a ${cameraValue}.`;
    if (details) prompt += ` The camera’s ${details.charAt(0).toLowerCase() + details.slice(1)} ensures professional‑grade quality.`;
    if (styleDescs.length) {
      const pairs = styleNames.map((n,i) => `${n} (${styleDescs[i]})`);
      prompt += ` The visual aesthetic draws inspiration from ${pairs.join(', ')}.`;
    }
    if (custom) prompt += ` Additional descriptors include ${custom}.`;
    if (photoUpload.files && photoUpload.files.length) prompt += ` The uploaded reference image informs composition and mood.`;
    promptOutput.value = prompt.replace(/\s+/g,' ').trim();
  }

  generateButton.addEventListener('click', generatePrompt);
});

function copyPrompt() {
  const out = document.getElementById('promptOutput');
  out.select();
  const ok = document.execCommand('copy');
  alert(ok ? 'Prompt copied to clipboard!' : 'Please copy the text manually.');
}
