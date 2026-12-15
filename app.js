const container = document.querySelector(".container");
const image = document.querySelector("#music-image");
const title = document.querySelector("#music-details .title");
const singer = document.querySelector("#music-details .singer");
const play = document.querySelector("#controls #play");
const prev = document.querySelector("#controls #prev");
const next = document.querySelector("#controls #next");
const shuffle = document.querySelector("#controls #shuffle");
const repeat = document.querySelector("#controls #repeat");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current-time");
const progressBar = document.querySelector("#progress-bar");
const volume = document.querySelector("#volume");
const volumeBar = document.querySelector("#volume-bar");
const audio = document.querySelector("#audio");
const ul = document.querySelector("ul");
const player = new MusicPlayer(musicList);

window.addEventListener("load", () => {
    let music = player.getMusic();
    displayMusic(music);
    displayMusicList(player.musicList);
    isPlayingNow();
});
play.addEventListener("click", () => {
    const isMusicPlay = container.classList.contains("playing");
    isMusicPlay ? pauseMusic() : playMusic();
});
prev.addEventListener("click", () => { prevMusic() });
next.addEventListener("click", () => { nextMusic() });
shuffle.addEventListener("click", () => {
    player.shuffle = !player.shuffle;
    player.played = [player.index];//start a new shuffle round with the current song
    shuffle.classList.toggle("mode-on", player.shuffle);//highlight the button while shuffle is on
});
let repeatMode = "off";
repeat.addEventListener("click", () => {
    if(repeatMode === "off") {
        repeatMode = "all";//when all songs are played, run the list again
        repeat.title = "Repeat all";
    } else if(repeatMode === "all") {
        repeatMode = "one";
        audio.loop = true;//replay the current song when it ends
        repeat.title = "Repeat one";
    } else {
        repeatMode = "off";//when all songs are played, stop
        audio.loop = false;
        repeat.title = "Repeat off";
    }
    repeat.classList.toggle("mode-on", repeatMode !== "off");
    repeat.classList.toggle("repeat-one", repeatMode === "one");
});

function displayMusic(music) {
    title.innerText = music.getName();
    singer.innerText = music.singer;
    image.src = "img/" + music.img;
    audio.src = "mp3/" + music.file;
}
const prevMusic = () => {
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}
const nextMusic = () => {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}
const pauseMusic = () => {
    container.classList.remove("playing");
    play.querySelector("i").classList = "fa-solid fa-play";
    audio.pause();
}
const playMusic = () => {
    container.classList.add("playing");
    play.querySelector("i").classList = "fa-solid fa-pause";
    audio.play();
}

const calculateTime = (totalSeconds) => { //function
    const minutes = Math.floor(totalSeconds / 60);//calculate minutes
    const seconds = Math.floor(totalSeconds % 60);//remaining seconds
    const formattedSeconds = seconds < 10 ? `0${seconds}`: `${seconds}`;
    const result = `${minutes}:${formattedSeconds}`;//combine minutes and seconds
    return result;
}
audio.addEventListener("loadedmetadata", () => {
    duration.textContent = calculateTime(audio.duration); //update duration
    progressBar.max = Math.floor(audio.duration);
});
audio.addEventListener("timeupdate", () => {
    progressBar.value = Math.floor(audio.currentTime);//update progress bar value
    currentTime.textContent = calculateTime(progressBar.value);//update current time
});
progressBar.addEventListener("input", () => {
    currentTime.textContent = calculateTime(progressBar.value);
    audio.currentTime = progressBar.value;//sync audio current time with progress bar
});

let volumeState = "unmuted";
volumeBar.addEventListener("input", (e) => {
    const value = e.target.value;
    audio.volume = value / 100; //update volume between 0 and 1
    if(value == 0) {
        audio.muted = true;
        volumeState = "muted";
        volume.classList = "fa-solid fa-volume-xmark";
    } else {
        audio.muted = false;
        volumeState = "unmuted";
        volume.classList = "fa-solid fa-volume-high";
    }
});//if audio is unmuted, mute it and update the volume icon and bar
volume.addEventListener("click", () => {
    if(volumeState==="unmuted") {
        audio.muted = true;
        volumeState = "muted";
        volume.classList = "fa-solid fa-volume-xmark";
        volumeBar.value = 0;
    } else {
        audio.muted = false;
        volumeState = "unmuted";
        volume.classList = "fa-solid fa-volume-high";
        volumeBar.value = 100;
    }
});//if audio is muted, unmute it and update the volume icon and bar
const displayMusicList = (list) => {
    for(let i=0; i < list.length; i++) {
        let liTag = //create a list item tag for each music item
        `
            <li li-index='${i}' onclick="selectedMusic(this)" class="list-group-item d-flex
                justify-content-between align-items-center">
                <span>${list[i].getName() + " - " + list[i].getSinger()}</span>
                <span id="music-${i}" class="badge badge-accent rounded-pill"></span>
                <audio class="music-${i}" src="mp3/${list[i].file}"></audio>
            </li>
        `;
        ul.insertAdjacentHTML("beforeend", liTag);
        let liAudioDuration = ul.querySelector(`#music-${i}`);
        let liAudioTag = ul.querySelector(`.music-${i}`);
        liAudioTag.addEventListener("loadeddata", () => {
            liAudioDuration.innerText = calculateTime(liAudioTag.duration);
        });
    }
}
const selectedMusic = (li) => {
    player.index = Number(li.getAttribute("li-index"));//display the selected music
    displayMusic(player.getMusic());//play the selected music
    playMusic();
    isPlayingNow();
}//select a music from the list
const isPlayingNow = () => {
    for(let li of ul.querySelectorAll("li")) {
        if(li.classList.contains("playing"))
            li.classList.remove("playing");
        if(li.getAttribute("li-index") == player.index)
            li.classList.add("playing");
    }
}//check if the music is playing now
audio.addEventListener("ended", () => {
    if(repeatMode === "off" && player.isLast())
        pauseMusic();//the last song finished and repeat is off, so stop
    else
        nextMusic();
})//when the current one finishes play the next song automatically