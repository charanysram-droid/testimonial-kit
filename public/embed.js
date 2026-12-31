(function () {
  var SUPABASE_URL = 'https://fvhynwrfvbkoiozyjfga.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2aHlud3JmdmJrb2lvenlqZmdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNzA5NzcsImV4cCI6MjExMzk0Njk3N30.VWKXSVrZfwiqmLeOf_04sosKD-Yz4L-s_mmuluJyz30';

  function renderCard(t) {
    var card = document.createElement('div');
    card.style.cssText =
      'background:#fff;border:1px solid #E2DDD2;border-radius:16px;padding:24px;font-family:Inter,system-ui,sans-serif;color:#14120E;box-shadow:0 1px 2px rgba(0,0,0,0.05);';
    card.innerHTML =
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">' +
      '<div style="width:40px;height:40px;border-radius:50%;background:#0F4C46;color:#F7F4EE;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;">' +
      (t.name ? t.name.charAt(0).toUpperCase() : '?') +
      '</div>' +
      '<div>' +
      '<div style="font-weight:600;font-size:15px;line-height:1.2;">' +
      (t.name || '') +
      '</div>' +
      '<div style="font-size:13px;color:#5E5A50;line-height:1.2;margin-top:2px;">' +
      [t.role || '', t.company || ''].filter(Boolean).join(' · ') +
      '</div>' +
      '</div>' +
      '</div>' +
      '<blockquote style="margin:0;font-size:15.5px;line-height:1.6;font-style:italic;color:#14120E;">"' +
      (t.text || '') +
      '"</blockquote>';
    return card;
  }

  function loadWall(el, spaceSlug) {
    el.innerHTML = '<div style="text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;">Loading testimonials…</div>';

    // 1. Fetch space ID from slug
    fetch(SUPABASE_URL + '/rest/v1/spaces?select=id&slug=eq.' + encodeURIComponent(spaceSlug), {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
      },
    })
      .then(function (r) { return r.json(); })
      .then(function (spaces) {
        if (!spaces || spaces.length === 0) {
          el.innerHTML = '<div style="text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;">Space not found.</div>';
          return;
        }
        var spaceId = spaces[0].id;

        // 2. Fetch testimonials for that space ID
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
          el.innerHTML = '<div style="text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;border:1px dashed #D8D2C6;border-radius:12px;">No testimonials yet.</div>';
          return;
        }
        var grid = document.createElement('div');
        grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;';
        data.forEach(function (t) { grid.appendChild(renderCard(t)); });
        el.appendChild(grid);
      })
      .catch(function (err) {
        console.error('TestimonialKit error:', err);
        el.innerHTML = '<div style="text-align:center;padding:40px;color:#5E5A50;font:14px/1.4 Inter,system-ui,sans-serif;">Failed to load.</div>';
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
