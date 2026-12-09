// The shared router owns navigation, playback, and the page footer.
window.renderFilms = function renderFilms({backHome, link, foot}) {
  const films = window.AFTER_HOURS_FILMS;
  const reference = window.AFTER_HOURS_STATIC_REFERENCE;
  const place = films['cork-and-crust'];
  const chapters = [
    ['place', 'The place'],
    ['invitation', 'The invitation'],
    ['people', 'The people'],
    ['identity', 'The identity']
  ];

  function player(film) {
    return `<figure class="film-player" style="--ratio:${film.aspectRatio}">
      <video data-src="${film.src}" poster="${film.poster}" muted loop controls playsinline preload="none"
        aria-label="${film.title} — ${film.category}"></video>
      <p class="film-error" role="status" hidden>Playback is unavailable here. <a href="${film.src}">Open the original film ↗</a></p>
    </figure>`;
  }

  function chapterLabel(index) {
    return `<span class="micro film-label">0${index + 1} / ${chapters[index][1]}</span>`;
  }

  function note(film) {
    return `<aside class="film-note"><span class="micro">Creative note</span><p>${film.creativeNote}</p>
      <span class="film-category">${film.category}</span></aside>`;
  }

  function portrait(index, film) {
    const id = chapters[index][0];
    return `<section class="shell film-chapter film-split" id="film-${id}" aria-labelledby="heading-${id}">
      <div class="film-story">${chapterLabel(index)}<h2 id="heading-${id}" tabindex="-1">${film.heading}</h2>
        <p>${film.description}</p></div>
      ${player(film)}
      <div class="film-details">${note(film)}
        ${id === 'invitation' ? `<figure class="film-reference">
          <img src="${reference.src}" width="1080" height="1425" loading="lazy"
            alt="Smash burger on cream with the headline Your ex is dry. Our burgers aren’t.">
          <figcaption>Static creative reference</figcaption></figure>` : ''}
      </div>
    </section>`;
  }

  function identity(film) {
    return `<article class="identity-film">
      <div class="identity-copy"><span class="micro">${film.title}</span><h3>${film.heading}</h3>
        <p>${film.description}</p></div>
      ${player(film)}
      ${film.relatedProject ? link(film.relatedProject.slice(2), 'Explore the Celeste project') : ''}
    </article>`;
  }

  return `<section class="shell films-intro" aria-labelledby="films-title">
    <div class="films-topline"><span class="micro film-label">AFTER HOURS / FILMS</span>${backHome()}</div>
    <div class="films-lead"><h1 id="films-title">MAKE THEM LOOK.<em>Make them feel.</em></h1>
      <div class="films-lead-copy"><p>The food. The room. The people. Short films that give someone a reason to stop scrolling—and picture themselves there.</p>
        <div class="film-links"><a href="#film-place" class="textlink" data-film-jump>Explore the films ↓</a>${link('contact', 'Start a conversation')}</div>
      </div></div>
  </section>
  <section class="shell film-chapter film-feature" id="film-place" aria-labelledby="heading-place">
    ${chapterLabel(0)}
    <div class="feature-intro"><h2 id="heading-place" tabindex="-1">${place.heading}</h2><p>${place.description}</p></div>
    ${player(place)}${note(place)}
  </section>
  ${portrait(1, films['burger-night'])}
  ${portrait(2, films['four-walls'])}
  <section class="shell film-chapter" id="film-identity" aria-labelledby="heading-identity">
    ${chapterLabel(3)}<h2 id="heading-identity" tabindex="-1">A visual identity, set in motion.</h2>
    <div class="identity-pair">${identity(films['celeste-pizza-reel'])}${identity(films['after-hours-brand-film'])}</div>
  </section>
  <section class="shell film-closing"><h2>Your restaurant has a story.<em>Let’s put it in motion.</em></h2>
    <p>A signature dish, a busy room, a new opening, or the people behind it. Tell us what you want people to remember.</p>
    <div class="film-links">${link('contact', 'Let’s talk about your restaurant')}${link('work', 'View all design work')}</div>
  </section>${foot()}`;
};
