const {execFileSync} = require("node:child_process");
const rate = 44100;
const tau = 2 * Math.PI;

function render(path, length, voices) {
  const samples = new Float32Array(Math.floor(length * rate));
  for (const [start, hz, duration, volume, attack] of voices) {
    for (let i = 0; i < duration * rate; i++) {
      const t = i / rate;
      const env = Math.min(1, t / attack) * (1 - t / duration) ** 2;
      const phase = tau * hz * t;
      samples[Math.floor(rate * start) + i] += volume * env *
        (Math.sin(phase) + .36 * Math.sin(phase * 1.002) + .12 * Math.sin(phase * 2));
    }
  }
  execFileSync("ffmpeg", ["-v","error","-y","-f","f32le","-ar",String(rate),"-ac","1",
    "-i","pipe:0","-b:a","96k",path], {input: Buffer.from(samples.buffer)});
}

module.exports = (path, index) => {
  if (index) return render(path, .15, [[0, 360 + index * 70, .14, .065, .01]]);
  const tones = [];
  const chords = [[110,165,247,330],[87,131,220,294],[98,147,220,247],[82,123,196,294]];
  for (let i=0;i<8;i++) {
    chords[i%4].forEach((hz,j) => tones.push([i*6+j*.4, hz, 11, .084, 3]));
    tones.push([i*6+3, [659,523,587,494,440,659,740,587][i], 7, .036, .25]);
  }
  render(path, 55, tones);
};
