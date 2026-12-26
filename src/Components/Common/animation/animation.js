// The step that ends each running animation, by element. An element that is
// opened while it is still closing (or the other way round) drops the old one:
// otherwise it would hide an answer that has just been opened.
const running = new WeakMap();

const finishLater = (el, finish, duration) => {
    window.clearTimeout(running.get(el));

    running.set(el, window.setTimeout(() => {
        running.delete(el);
        finish();
    }, duration));
};

export function slideDown(el, duration = 300) {
    // Where it starts: 0 when hidden, or as tall as it is now when it was still closing.
    const from = window.getComputedStyle(el).display === 'none' ? 0 : el.offsetHeight;

    el.style.removeProperty('transition');
    el.style.removeProperty('height');
    el.style.removeProperty('display');
    let display = window.getComputedStyle(el).display;
    if (display === 'none') display = 'block';
    el.style.display = display;

    let height = el.offsetHeight;
    el.style.overflow = 'hidden';
    el.style.height = from + 'px';

    el.offsetHeight; 

    el.style.transition = `height ${duration}ms ease`;
    el.style.height = height + 'px';

    finishLater(el, () => {
        el.style.removeProperty('height');
        el.style.removeProperty('overflow');
        el.style.removeProperty('transition');
    }, duration);
}

export function slideUp(el, duration = 300) {
    el.style.height = el.offsetHeight + 'px';
    el.style.overflow = 'hidden';
    el.offsetHeight;

    el.style.transition = `height ${duration}ms ease`;
    el.style.height = 0;

    finishLater(el, () => {
        el.style.display = 'none';
        el.style.removeProperty('height');
        el.style.removeProperty('overflow');
        el.style.removeProperty('transition');
    }, duration);
}
