// Keep readers in the same section when they switch editions.
const languageNav = document.querySelector('.languages');
languageNav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  const headerBottom = document.querySelector('header').getBoundingClientRect().bottom;
  let sectionId = '';
  for (const section of document.querySelectorAll('main section[id]')) {
    if (section.getBoundingClientRect().top <= headerBottom + 32) sectionId = section.id;
  }
  link.hash = sectionId;
});
