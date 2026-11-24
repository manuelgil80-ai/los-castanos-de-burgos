const reviewTrack = document.querySelector('#guest-reviews-track');
const reviewControls = document.querySelector('.guest-reviews-controls');

if (reviewTrack && reviewControls) {
  const firstReview = reviewTrack.firstElementChild;
  const syncControls = () => {
    reviewControls.hidden = reviewTrack.scrollWidth <= reviewTrack.clientWidth + 1;
  };
  syncControls();
  window.addEventListener('resize', syncControls);

  for (const button of reviewControls.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.direction);
      const gap = parseFloat(getComputedStyle(reviewTrack).columnGap);
      reviewTrack.scrollBy({left: direction * (firstReview.offsetWidth + gap)});
    });
  }
}