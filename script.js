const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const audioFile = document.getElementById('audioFile');
const generate = document.getElementById('generate');

let audioCtx, analyser, dataArray;

function animate() {
    requestAnimationFrame(animate);
    if (!analyser || !dataArray) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    analyser.getByteFrequencyData(dataArray);
    console.log(dataArray);
}

generate.addEventListener('click', () => {
    const audioCtx = new AudioContext();
    const audio = new Audio();
    audio.src = URL.createObjectURL(audioFile.files[0]);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    const source = audioCtx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    audio.play();
    animate();
});