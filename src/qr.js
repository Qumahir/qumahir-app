// Pemindai QR memakai kamera belakang + jsQR (jalan di iPhone/Android, termasuk mode PWA).
import jsQR from 'jsqr';

export async function pindaiQR(videoEl, { onHasil, onGagal }) {
  let stream, aktif = true, raf;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
  } catch (e) {
    onGagal('Kamera tidak bisa dibuka. Izinkan akses kamera di pengaturan browser.');
    return () => {};
  }
  videoEl.srcObject = stream;
  videoEl.setAttribute('playsinline', '');
  await videoEl.play().catch(() => {});
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const loop = () => {
    if (!aktif) return;
    if (videoEl.readyState >= 2 && videoEl.videoWidth) {
      const w = 480, h = Math.round((videoEl.videoHeight / videoEl.videoWidth) * w);
      cv.width = w; cv.height = h;
      ctx.drawImage(videoEl, 0, 0, w, h);
      const kode = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
      if (kode && kode.data) { berhenti(); onHasil(kode.data); return; }
    }
    raf = requestAnimationFrame(loop);
  };
  const berhenti = () => { aktif = false; cancelAnimationFrame(raf); stream.getTracks().forEach((t) => t.stop()); };
  loop();
  return berhenti;
}
