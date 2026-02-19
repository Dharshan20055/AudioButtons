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

const drumData = [
    { id: "crash", type: "crash", key: "w", label: "W", src: "sounds/crash.mp3" },
    { id: "hihat", type: "hi-hat", key: "a", label: "A", src: "sounds/hithat.mp3" },
    { id: "drum1", type: "kick", key: "d", label: "D", src: "sounds/drum1.mp3" },
    { id: "drum2", type: "snare", key: "s", label: "S", src: "sounds/drum2.mp3" },
    { id: "drum3", type: "tom", key: "j", label: "J", src: "sounds/drum3.mp3" },
    { id: "drum4", type: "tom", key: "k", label: "K", src: "sounds/drum4.mp3" },
    { id: "drum5", type: "tom", key: "l", label: "L", src: "sounds/drum5.mp3" }
];

document.addEventListener('DOMContentLoaded', () => {
    initNormalButtons();
    initDrumKit();
    initModeSwitcher();
});

function initNormalButtons() {
    const container = document.getElementById('button-container');
    audioData.forEach(item => {
        const audio = document.createElement('audio');
        audio.id = item.id;
        audio.src = item.src;
        document.body.appendChild(audio);

        const button = document.createElement('button');
        button.innerHTML = `<span>${item.label}</span><small style="font-size: 10px; opacity: 0.5;">[${item.key}]</small>`;
        button.onclick = () => playSound(item.id, button);
        container.appendChild(button);
    });
}

function initDrumKit() {
    const drumKit = document.querySelector('.drum-kit');
    drumData.forEach(item => {
        const audio = document.createElement('audio');
        audio.id = item.id;
        audio.src = item.src;
        document.body.appendChild(audio);

        const drumDiv = document.createElement('div');
        drumDiv.className = `drum ${item.type}`;
        drumDiv.id = `drum-${item.id}`;

        const pad = document.createElement('div');
        pad.className = 'drum-pad';
        pad.innerText = item.label;

        const label = document.createElement('div');
        label.className = 'drum-label';
        label.innerText = item.id.replace('-', ' ');

        drumDiv.appendChild(pad);
        drumDiv.appendChild(label);
        drumDiv.onclick = () => playSound(item.id, drumDiv);

        drumKit.appendChild(drumDiv);
    });
}

function initModeSwitcher() {
    const normalBtn = document.getElementById('normal-btn-toggle');
    const drumsBtn = document.getElementById('drums-btn-toggle');
    const normalView = document.getElementById('normal-view');
    const drumView = document.getElementById('drum-view');

    normalBtn.onclick = () => {
        normalBtn.classList.add('active');
        drumsBtn.classList.remove('active');
        normalView.classList.remove('hidden');
        drumView.classList.add('hidden');
    };

    drumsBtn.onclick = () => {
        drumsBtn.classList.add('active');
        normalBtn.classList.remove('active');
        drumView.classList.remove('hidden');
        normalView.classList.add('hidden');
    };
}

function playSound(trackId, element) {
    const audio = document.getElementById(trackId);
    if (audio) {
        audio.currentTime = 0;
        audio.play();

        if (element) {
            element.classList.add('playing');
            setTimeout(() => {
                element.classList.remove('playing');
            }, 100);
        }
    }
}

document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    const isNormalVisible = !document.getElementById('normal-view').classList.contains('hidden');

    if (isNormalVisible) {
        const item = audioData.find(d => d.key === key);
        if (item) {
            const buttons = document.querySelectorAll('#button-container button');
            const index = audioData.findIndex(d => d.key === key);
            playSound(item.id, buttons[index]);
        }
    } else {
        const item = drumData.find(d => d.key === key);
        if (item) {
            const drumDiv = document.getElementById(`drum-${item.id}`);
            playSound(item.id, drumDiv);
        }
    }
});

