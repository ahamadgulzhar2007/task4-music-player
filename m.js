const songs = [
        { title: "Song One", src: "song1.mp3" },
        { title: "Song Two", src: "song2.mp3" },
        { title: "Song Three", src: "song3.mp3" }
    ];

    let index = 0;
    const audio = document.getElementById("audio");
    const title = document.getElementById("title");
    const progress = document.getElementById("progress");

    loadSong();

    function loadSong() {
        audio.src = songs[index].src;
        title.innerText = songs[index].title;
    }

    function playPause() {
        if (audio.paused) {
            audio.play();
        } else {
            audio.pause();
        }
    }

    function nextSong() {
        index = (index + 1) % songs.length;
        loadSong();
        audio.play();
    }

    function prevSong() {
        index = (index - 1 + songs.length) % songs.length;
        loadSong();
        audio.play();
    }

    audio.addEventListener("timeupdate", () => {
        progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    });

    progress.addEventListener("input", () => {
        audio.currentTime = (progress.value / 100) * audio.duration;
    });

    function setVolume(val) {
        audio.volume = val;
    }