const upload = document.getElementById('upload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const download = document.getElementById('download');

upload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  const img = new Image();
  img.src = URL.createObjectURL(file);
  
  img.onload = () => {
    canvas.width = 512;
    canvas.height = 512;
    
    ctx.clearRect(0, 0, 512, 512);
    
    // centraliza a imagem
    const ratio = Math.min(
      512 / img.width,
      512 / img.height
    );
    
    const w = img.width * ratio;
    const h = img.height * ratio;
    const x = (512 - w) / 2;
    const y = (512 - h) / 2;
    
    ctx.drawImage(img, x, y, w, h);
  };
});

download.addEventListener('click', () => {
  canvas.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'figurinha.webp';
    a.click();
  }, 'image/webp', 0.9);
});