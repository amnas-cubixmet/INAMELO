// Validate MPEG Layer III frames, allowing an optional ID3 header and footer.
/** @param {Uint8Array} data */
export function validMp3(data) {
  let start = 0;
  let end = data.length;
  if (data[0] === 73 && data[1] === 68 && data[2] === 51) {
    if (data.length < 10 || data.slice(6, 10).some(byte => byte > 127)) return false;
    start = 10 + (data[6] << 21) + (data[7] << 14) + (data[8] << 7) + data[9] + ((data[5] & 16) && data[3] === 4 ? 10 : 0);
  }
  if (end >= 128 && data[end - 128] === 84 && data[end - 127] === 65 && data[end - 126] === 71) end -= 128;
  let frames = 0;
  while (start + 4 <= end) {
    const first = data[start], second = data[start + 1], third = data[start + 2];
    const version = (second >> 3) & 3;
    const layer = (second >> 1) & 3;
    const bitrateIndex = third >> 4;
    const rateIndex = (third >> 2) & 3;
    if (first !== 255 || (second & 224) !== 224 || version === 1 || layer !== 1 ||
        bitrateIndex === 0 || bitrateIndex === 15 || rateIndex === 3) return false;
    const bitrate = (version === 3 ? [0,32,40,48,56,64,80,96,112,128,160,192,224,256,320] :
      [0,8,16,24,32,40,48,56,64,80,96,112,128,144,160])[bitrateIndex];
    const rate = [44100,48000,32000][rateIndex] / (version === 3 ? 1 : version === 2 ? 2 : 4);
    start += Math.floor((version === 3 ? 144000 : 72000) * bitrate / rate) + ((third >> 1) & 1);
    frames++;
  }
  return frames > 1 && start === end;
}
