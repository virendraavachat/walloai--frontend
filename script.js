const API_URL = "https://walloai-backend.vercel.app";

document.getElementById('promptForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const prompt = document.getElementById('prompt').value;
  const model = document.getElementById('model').value;

  const btn = e.target.querySelector('button');
  btn.disabled = true;
  btn.textContent = "Generating...";

  try {
    const res = await fetch(API_URL + '/generate', {
      method: 'POST',
      body: JSON.stringify({ prompt, model }),
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    if (data && data.url) {
      const img = document.createElement('img');
      img.src = data.url;
      document.getElementById('gallery').prepend(img);
    } else {
      alert("No image returned.");
    }
  } catch (err) {
    alert("Error generating image.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate";
  }
});
