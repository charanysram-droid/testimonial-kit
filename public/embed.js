(function () {
  var SUPABASE_URL = 'https://fvhynwrfvbkoiozyjfga.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2aHlud3JmdmJrb2lvenlqZmdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNzA5NzcsImV4cCI6MjExMzk0Njk3N30.VWKXSVrZfwiqmLeOf_04sosKD-Yz4L-s_mmuluJyz30';

  function renderCard(t) {
    var card = document.createElement('div');
    card.style.cssText =
      'background:#fff;border:1px solid #E2DDD2;border-radius:16px;padding:24px;font-family:Inter,system-ui,sans-serif;color:#14120E;box-shadow:0 1px 2px rgba(0,0,0,0.05);';

    var header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;gap:12px;margin-bottom:16px;';

    var avatar = document.createElement('div');
    avatar.style.cssText =
      'width:40px;height:40px;border-radius:50%;background:#0F4C46;color:#F7F4EE;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;flex-shrink:0;';
    var initial = t.name && typeof t.name === 'string' ? t.name.charAt(0).toUpperCase() : '?';
    avatar.textContent = initial;

    var info = document.createElement('div');
    info.style.cssText = 'min-width:0;';

    var nameEl = document.createElement('div');
    nameEl.style.cssText = 'font-weight:600;font-size:15px;line-height:1.2;';
    nameEl.textContent = t.name || '';

    var subEl = document.createElement('div');
    subEl.style.cssText = 'font-size:13px;color:#5E5A50;line-height:1.2;margin-top:2px;';
    var parts = [t.role, t.company].filter(Boolean);
    subEl.textContent = parts.join(' · ');

    info.appendChild(nameEl);
    info.appendChild(subEl);
    header.appendChild(avatar);
    header.appendChild(info);

    var blockquote = document.createElement('blockquote');
    blockquote.style.cssText = 'margin:0;font-size:15.5px;line-height:1.6;font-style:italic;color:#14120E;';
    blockquote.textContent = '"' + (t.text || '') + '"';

    card.appendChild(header);
    card.appendChild(blockquote);

    if (t.video_url) {
      var videoContainer = document.createElement('div');
      videoContainer.style.cssText = 'margin-top:16px;';
      var video = document.createElement('video');
      video.src = t.video_url;
      video.controls = true;
      video.style.cssText = 'width:100%;aspect-ratio:16/9;border-radius:12px;background:#000;';
      videoContainer.appendChild(video);
      card.appendChild(videoContainer);
    }

    return card;
  }

  function loadWall(el, spaceSlug) {
    el.innerHTML = '';
    var loadingDiv = document.createElement('div');
    loadingDiv.style.cssText = 'text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;';
    loadingDiv.textContent = 'Loading testimonials…';
    el.appendChild(loadingDiv);

    fetch(SUPABASE_URL + '/rest/v1/spaces?select=id&slug=eq.' + encodeURIComponent(spaceSlug), {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
      },
    })
      .then(function (r) { return r.json(); })
      .then(function (spaces) {
        if (!spaces || spaces.length === 0) {
          el.innerHTML = '';
          var errDiv = document.createElement('div');
          errDiv.style.cssText = 'text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;';
          errDiv.textContent = 'Space not found.';
          el.appendChild(errDiv);
          return;
        }
        var spaceId = spaces[0].id;

        return fetch(SUPABASE_URL + '/rest/v1/testimonials?select=*&space_id=eq.' + spaceId + '&approved=eq.true&order=created_at.desc', {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
          },
        });
      })
      .then(function (r) { return r ? r.json() : []; })
      .then(function (data) {
        if (!data) return;
        el.innerHTML = '';
        if (data.length === 0) {
          var emptyDiv = document.createElement('div');
          emptyDiv.style.cssText = 'text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;border:1px dashed #D8D2C6;border-radius:12px;';
          emptyDiv.textContent = 'No testimonials yet.';
          el.appendChild(emptyDiv);
          return;
        }
        var grid = document.createElement('div');
        grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;';
        data.forEach(function (t) { grid.appendChild(renderCard(t)); });
        el.appendChild(grid);
      })
      .catch(function (err) {
        console.error('TestimonialKit error:', err);
        el.innerHTML = '';
        var failDiv = document.createElement('div');
        failDiv.style.cssText = 'text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;';
        failDiv.textContent = 'Failed to load testimonials.';
        el.appendChild(failDiv);
      });
  }

  function init() {
    var els = document.querySelectorAll('[data-space]');
    els.forEach(function (el) {
      var slug = el.getAttribute('data-space');
      if (!slug) return;
      el.id = 'tk-wall-' + slug;
      loadWall(el, slug);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
