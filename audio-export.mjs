// The encoder is a separate, replaceable, same-origin script, loaded on demand.
let encoderPromise;
function loadEncoder() {
  if (!encoderPromise) encoderPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('./vendor/lamejs-1.2.1.min.js', import.meta.url);
    script.onload = () => {
      if (typeof globalThis.lamejs?.Mp3Encoder === 'function') resolve(globalThis.lamejs.Mp3Encoder);
      else { script.remove(); reject(new Error('MP3 encoder unavailable')); }
    };
    script.onerror = () => { script.remove(); reject(new Error('MP3 encoder unavailable')); };
    document.head.append(script);
  }).catch(error => { encoderPromise = null; throw error; });
  return encoderPromise;
}

export async function makeMp3(blob) {
  if (!blob?.size) throw new Error('Empty audio');
  if (/^audio\/(mpeg|mp3)(;|$)/i.test(blob.type)) return blob;
  const Offline = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
  if (!Offline) throw new Error('Audio decoding unavailable');
  const rate = 44100;
  const decoder = new Offline(1, 1, rate);
  // Decoding an entire file keeps it on the device; cap unusually large imports.
  if (blob.size > 64 * 1024 * 1024) throw new Error('Audio file too large');
  const decoded = await decoder.decodeAudioData(await blob.arrayBuffer());
  if (!decoded.length || decoded.duration > 20 * 60) throw new Error('Audio duration unsupported');
  const Encoder = await loadEncoder();
  const stereo = decoded.numberOfChannels > 1;
  const encoder = new Encoder(stereo ? 2 : 1, rate, stereo ? 128 : 96);
  const frames = [];
  const left = decoded.getChannelData(0), right = stereo ? decoded.getChannelData(1) : left;
  const size = 1152, l = new Int16Array(size), r = stereo ? new Int16Array(size) : l;
  const pcm = x => Math.round(Math.max(-1, Math.min(1, x)) * (x < 0 ? 32768 : 32767));
  for (let offset = 0, block = 0; offset < left.length; offset += size, block++) {
    const count = Math.min(size, left.length - offset);
    for (let i = 0; i < count; i++) {
      l[i] = pcm(left[offset + i]);
      if (stereo) r[i] = pcm(right[offset + i]);
    }
    const frame = encoder.encodeBuffer(l.subarray(0, count), r.subarray(0, count));
    if (frame.length) frames.push(frame);
    // Keep touch and keyboard responsive on longer recordings.
    if (block % 16 === 15) await new Promise(resolve => setTimeout(resolve, 0));
  }
  const last = encoder.flush();
  if (last.length) frames.push(last);
  if (!frames.length) throw new Error('MP3 encoder produced no data');
  return new Blob(frames, {type: 'audio/mpeg'});
}
