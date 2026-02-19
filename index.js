const audioData = [
    { id: "track1", src: "sounds/sound1.mp3", key: "a", label: "A" },
    { id: "track2", src: "sounds/blendertimer-censor-beep-1-second-8112.mp3", key: "b", label: "B" },
    { id: "track3", src: "sounds/33446737-joy-whistle-181038.mp3", key: "c", label: "C" },
    { id: "track4", src: "sounds/sound4.mp3", key: "d", label: "D" },
    { id: "track5", src: "sounds/sound5.mp3", key: "e", label: "E" },
    { id: "track6", src: "sounds/sound6.mp3", key: "f", label: "F" },
    { id: "track7", src: "sounds/mixkit-arcade-retro-game-over-213.wav", key: "g", label: "G" },
    { id: "track8", src: "sounds/sound8.wav", key: "h", label: "H" },
    { id: "track9", src: "sounds/sound9.wav", key: "i", label: "I" },
    { id: "track10", src: "sounds/sound10.wav", key: "j", label: "J" },
    { id: "track11", src: "sounds/sound11.wav", key: "k", label: "K" },
    { id: "track12", src: "sounds/sound12.wav", key: "l", label: "L" },
    { id: "track13", src: "sounds/sound13.wav", key: "m", label: "M" },
    { id: "track14", src: "sounds/sound14.wav", key: "n", label: "N" },
    { id: "track15", src: "sounds/sound15.wav", key: "o", label: "O" },
    { id: "track16", src: "sounds/sound16.wav", key: "p", label: "P" },
    { id: "track17", src: "sounds/sound17.wav", key: "q", label: "Q" },
    { id: "track18", src: "sounds/sound18.wav", key: "r", label: "R" },
    { id: "track19", src: "sounds/sound19.wav", key: "s", label: "S" },
    { id: "track20", src: "sounds/sound20.wav", key: "t", label: "T" }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('button-container');

    audioData.forEach(item => {
        const audio = document.createElement('audio');
        audio.id = item.id;
        audio.src = item.src;
        document.body.appendChild(audio);

        const button = document.createElement('button');
        button.innerText = item.label;
        button.onclick = () => playSound(item.id);
        container.appendChild(button);
    });
});

function playSound(trackId) {
    const audio = document.getElementById(trackId);
    if (audio) {
        audio.currentTime = 0;
        audio.play();
    }
}

document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    const item = audioData.find(d => d.key === key);
    if (item) {
        playSound(item.id);
    }
});
