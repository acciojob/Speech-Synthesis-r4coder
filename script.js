// Your script here.
const textInput = document.querySelector("#text");
const voiceSelect = document.querySelector("#voice");

const rateSlider = document.querySelector("#rate");
const pitchSlider = document.querySelector("#pitch");

const rateValue = document.querySelector("#rateValue");
const pitchValue = document.querySelector("#pitchValue");

const speakBtn = document.querySelector("#speakBtn");
const stopBtn = document.querySelector("#stopBtn");

const speechSynthesis = window.speechSynthesis;

let voices = [];


// Load available voices
function loadVoices() {

    voices = speechSynthesis.getVoices();

    voiceSelect.innerHTML = "";

    if (voices.length === 0) {

        const option = document.createElement("option");

        option.textContent = "No voices available";

        voiceSelect.appendChild(option);

        return;
    }

    voices.forEach((voice, index) => {

        const option = document.createElement("option");

        option.value = index;

        option.textContent =
            `${voice.name} (${voice.lang})`;

        voiceSelect.appendChild(option);

    });
}


// Load voices when browser provides them
speechSynthesis.addEventListener(
    "voiceschanged",
    loadVoices
);

loadVoices();


// Speak button
speakBtn.addEventListener("click", function () {

    const text = textInput.value.trim();

    if (text === "") {

        alert("Please enter some text.");

        return;
    }

    // Stop previous speech
    speechSynthesis.cancel();

    const utterance =
        new SpeechSynthesisUtterance(text);

    // Selected voice
    const selectedVoice =
        voices[voiceSelect.value];

    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    // Rate
    utterance.rate =
        Number(rateSlider.value);

    // Pitch
    utterance.pitch =
        Number(pitchSlider.value);

    // Speak
    speechSynthesis.speak(utterance);
});


// Stop button
stopBtn.addEventListener("click", function () {

    speechSynthesis.cancel();

});


// Rate slider
rateSlider.addEventListener("input", function () {

    rateValue.textContent =
        rateSlider.value;

});


// Pitch slider
pitchSlider.addEventListener("input", function () {

    pitchValue.textContent =
        pitchSlider.value;

});


// Change voice while speaking
voiceSelect.addEventListener("change", function () {

    if (speechSynthesis.speaking) {

        const text = textInput.value.trim();

        if (text === "") {
            return;
        }

        speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(text);

        const selectedVoice =
            voices[voiceSelect.value];

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        utterance.rate =
            Number(rateSlider.value);

        utterance.pitch =
            Number(pitchSlider.value);

        speechSynthesis.speak(utterance);
    }

});
