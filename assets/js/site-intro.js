(() => {
    const intro = document.getElementById('site-intro');
    const video = document.getElementById('site-intro-video');
    const page = document.querySelector('main');

    if (!intro || !video) return;

    let finished = false;
    let safetyTimer;

    document.body.classList.add('site-intro-active');
    if (page) page.inert = true;

    const finishIntro = () => {
        if (finished) return;

        finished = true;
        window.clearTimeout(safetyTimer);
        intro.classList.add('is-leaving');
        document.body.classList.remove('site-intro-active');
        if (page) page.inert = false;

        window.setTimeout(() => intro.remove(), 700);
    };

    const scheduleSafetyExit = (seconds = 12) => {
        window.clearTimeout(safetyTimer);
        safetyTimer = window.setTimeout(finishIntro, seconds * 1000);
    };

    const startVideo = () => {
        video.muted = true;
        video.defaultMuted = true;

        const playAttempt = video.play();
        if (playAttempt) {
            playAttempt.catch(() => window.setTimeout(finishIntro, 250));
        }
    };

    video.addEventListener('loadedmetadata', () => {
        const duration = Number.isFinite(video.duration) ? video.duration : 10;
        intro.style.setProperty('--site-intro-duration', `${duration}s`);
        scheduleSafetyExit(Math.min(Math.max(duration + 2, 12), 15));
    }, { once: true });

    video.addEventListener('playing', () => {
        intro.classList.add('is-playing');
    }, { once: true });

    video.addEventListener('ended', finishIntro, { once: true });
    video.addEventListener('error', () => window.setTimeout(finishIntro, 250), { once: true });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.pause();
        window.setTimeout(finishIntro, 450);
        return;
    }

    scheduleSafetyExit();
    startVideo();
})();
