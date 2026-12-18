  (function () {
    const sheet = $('shareOverlay'), trigger = $('shareBtn'), reader = $('rbShareBtn'), close = $('closeShareBtn');
    const post = $('sharePost'), status = $('shareStatus'), openX = $('shareX');
    const video = $('shareVideo'), filmStatus = $('shareFilmStatus'), retry = $('shareRetry');
    const download = $('shareDownload'), device = $('shareDevice'), native = $('shareNative');
    const uhd = $('shareUhd'), hd = $('shareHd'), dimensions = $('shareDimensions');
    let session = null, film = null;

    function releaseFilm() {
      if (!film) return;
      const previous = film;
      film = null;
      previous.request?.abort();
      if (previous.url) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        URL.revokeObjectURL(previous.url);
        previous.file = null;
      }
      video.hidden = device.hidden = true;
      native.removeAttribute('aria-disabled');
    }

    MODALS.share = {
      el: sheet, btn: trigger, flag: 'shareOpen',
      onDismiss(m) {
        releaseFilm();
        if (session.restoreTone) { setSound(true); syncButtons(); }
        session = null;
        download.removeAttribute('href');
        openX.removeAttribute('href');
        post.value = status.textContent = filmStatus.textContent = '';
        reader.setAttribute('aria-expanded', 'false');
        // On a phone the reader's opener lives inside the collapsed More menu.
        if (m.opener === reader && !reader.getClientRects().length) m.opener = rbMoreBtn;
      }
    };

    function filmFailed(message) {
      filmStatus.textContent = message;
      retry.hidden = false;
    }

    async function prepareFilm(quality) {
      releaseFilm();
      const isUhd = quality === 'uhd', label = isUhd ? '4K' : '1080p';
      const path = session.paths[quality];
      uhd.setAttribute('aria-pressed', String(isUhd));
      hd.setAttribute('aria-pressed', String(!isUhd));
      dimensions.textContent = isUhd ? '3840 × 2160' : '1920 × 1080';
      download.download = session.filename + '-' + label.toLowerCase() + '.mp4';
      download.textContent = 'Download ' + label + ' MP4';
      download.href = path; // Available even during loading or after a network failure.
      native.textContent = 'Share ' + label + ' video…';
      status.textContent = '';
      retry.hidden = true;
      filmStatus.textContent = 'Loading film…';
      // Each load has its own identity, including retries and 4K → 1080p → 4K.
      const request = new AbortController();
      const selected = { quality, request };
      film = selected;
      const timeout = setTimeout(() => request.abort(), 45000);
      let blob;
      try {
        const response = await fetch(path, { signal: request.signal });
        if (film !== selected) return;
        if (!response.ok) throw new Error('Film unavailable');
        blob = await response.blob();
      } catch {
        if (film === selected) filmFailed(request.signal.aborted ? 'Film took too long to load.' : 'Could not load the film.');
        return;
      } finally {
        clearTimeout(timeout);
        selected.request = null;
      }
      if (film !== selected) return;
      if (!blob.size || blob.type.startsWith('text/')) {
        filmFailed('Could not load the film.');
        return;
      }

      // One backing blob for playback, download and the device picker. No fetch in the share gesture.
      if (navigator.share && navigator.canShare) {
        const file = new File([blob], download.download, { type: 'video/mp4' });
        if (navigator.canShare({ files: [file] })) {
          selected.file = file;
          device.hidden = false;
        }
      }
      selected.url = URL.createObjectURL(selected.file || blob);
      download.href = selected.url;
      filmStatus.textContent = '';
      video.muted = true;
      video.src = selected.url;
      video.hidden = false;
    }

    video.addEventListener('error', () => {
      if (!film?.url || !video.error || video.src !== film.url) return;
      video.hidden = true;
      filmFailed('Preview unavailable. You can still download the MP4.');
    });
    for (const button of [uhd, hd]) {
      button.addEventListener('click', () => {
        if (button.value !== film.quality) prepareFilm(button.value);
      });
    }
    retry.addEventListener('click', () => {
      (film.quality === 'uhd' ? uhd : hd).focus({ preventScroll: true });
      prepareFilm(film.quality);
    });

    function syncIntent() {
      openX.href = 'https://x.com/intent/tweet?text=' + encodeURIComponent(post.value);
      status.textContent = '';
    }

    function resetPost() {
      post.value = session.post;
      post.scrollTop = 0;
      syncIntent();
    }

    function openShare(e) {
      settleTransition();
      const pl = plate(), share = PAPERS_BY_ID.get(pl.id).share;
      const theme = isLight() ? 'light' : 'dark', number = pad2(ui.idx + 1);
      $('sharePlate').textContent = number + ' · ' + info(pl).title;
      const paths = share[theme];
      $('shareTheme').textContent = paths ? theme : '';
      sheet.querySelector('.share-media').hidden = download.hidden = $('shareXHint').hidden = !paths;
      if (paths) openX.setAttribute('aria-describedby', 'shareXHint');
      else openX.removeAttribute('aria-describedby');
      const filename = 'ai-math-' + number + '-' + pl.id.replace(/_/g, '-') + '-' + theme;
      rbMenu(false);
      openModal('share', e.currentTarget, close);
      reader.setAttribute('aria-expanded', 'true');
      // A paused plate can still have its steady tone switched on.
      session = { post: share.post, paths, filename, restoreTone: ui.soundOn };
      if (session.restoreTone) { setSound(false); syncButtons(); }
      resetPost();
      if (paths) prepareFilm('uhd');
    }
    trigger.addEventListener('click', openShare);
    reader.addEventListener('click', openShare);
    trigger.hidden = reader.hidden = false;
    rbMoreBtn.setAttribute('aria-label', 'More controls: theme, play, sound, share on X');
    close.addEventListener('click', () => closeModal());
    sheet.addEventListener('keydown', (e) => {
      if (e.isComposing) { e.stopPropagation(); return; }
      if (e.key !== 'Tab') return;
      const first = e.shiftKey ? openX : close, last = e.shiftKey ? close : openX;
      if (e.target === last) { e.preventDefault(); first.focus(); }
    });

    post.addEventListener('input', syncIntent);
    $('shareReset').addEventListener('click', resetPost);
    $('shareCopy').addEventListener('click', async () => {
      const s = session, text = post.value;
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          if (session === s && post.value === text) status.textContent = 'Post copied.';
          return;
        } catch { /* Clipboard permission denied: leave the actual draft selected. */ }
      }
      if (session !== s || post.value !== text) return;
      post.focus();
      post.select();
      status.textContent = 'Text selected. Use Copy on your device.';
    });

    openX.addEventListener('click', () => video.pause());
    native.addEventListener('click', async () => {
      const selected = film;
      if (!selected?.file || native.hasAttribute('aria-disabled')) return;
      video.pause();
      status.textContent = '';
      native.setAttribute('aria-disabled', 'true');
      try {
        await navigator.share({ files: [selected.file], text: post.value });
      } catch (error) {
        if (film === selected && error.name !== 'AbortError') {
          status.textContent = 'Could not share the video. Try again or download the MP4.';
        }
      } finally {
        if (film === selected) native.removeAttribute('aria-disabled');
      }
    });
  })();
