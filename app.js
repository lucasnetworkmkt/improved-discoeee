// Native lazy loading prefetches far below the viewport; keep galleries from competing with the hero.
const deferredImages = document.querySelectorAll('img[data-src]')
function loadImage(image) {
  if (image.dataset.srcset) image.srcset = image.dataset.srcset
  image.src = image.dataset.src
  image.removeAttribute('data-src')
  image.removeAttribute('data-srcset')
}
if ('IntersectionObserver' in window) {
  const mediaObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      loadImage(entry.target)
      mediaObserver.unobserve(entry.target)
    }
  }, { rootMargin: '160px' })
  deferredImages.forEach(image => mediaObserver.observe(image))
} else deferredImages.forEach(loadImage)

const lightbox = document.querySelector('#lightbox')
const fullImage = lightbox.querySelector('img')
lightbox.querySelector('button').addEventListener('click', () => lightbox.close())
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close()
})

for (const carousel of document.querySelectorAll('[data-carousel]')) {
  const track = carousel.querySelector('.track')
  const slides = [...track.querySelectorAll('.slide')]
  const dotsContainer = carousel.querySelector('.dots')
  const previous = carousel.querySelector('.prev')
  const next = carousel.querySelector('.next')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let drag
  let moved = false

  function positions() {
    const max = track.scrollWidth - track.clientWidth
    return [...new Set(slides.map(slide => Math.min(max, slide.offsetLeft - slides[0].offsetLeft)))]
  }

  function getIndex(stops) {
    return stops.reduce((best, stop, index) =>
      Math.abs(stop - track.scrollLeft) < Math.abs(stops[best] - track.scrollLeft) ? index : best, 0)
  }

  function move(index) {
    const stops = positions()
    track.scrollTo({
      left: stops[Math.max(0, Math.min(index, stops.length - 1))],
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    })
  }

  function update() {
    const stops = positions()
    const current = getIndex(stops)
    if (dotsContainer.childElementCount !== stops.length) {
      dotsContainer.replaceChildren(...stops.map((stop, index) => {
        const dot = document.createElement('button')
        dot.className = 'dot'
        dot.setAttribute('aria-label', `Ver posição ${index + 1}`)
        dot.addEventListener('click', () => move(index))
        return dot
      }))
    }
    for (const [index, dot] of [...dotsContainer.children].entries()) {
      dot.setAttribute('aria-current', String(index === current))
    }
    previous.setAttribute('aria-disabled', String(current === 0))
    next.setAttribute('aria-disabled', String(current === stops.length - 1))
  }

  previous.addEventListener('click', () => move(getIndex(positions()) - 1))
  next.addEventListener('click', () => move(getIndex(positions()) + 1))
  let updateFrame
  function queueUpdate() {
    if (updateFrame) return
    updateFrame = requestAnimationFrame(() => { updateFrame = null; update() })
  }
  track.addEventListener('scroll', queueUpdate, { passive: true })
  new ResizeObserver(queueUpdate).observe(track)
  update()

  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(getIndex(positions()) + (event.key === 'ArrowRight' ? 1 : -1))
  })
  track.addEventListener('pointerdown', event => {
    moved = false
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft }
  })
  track.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return
    const distance = event.clientX - drag.x
    if (!moved && Math.abs(distance) < 6) return
    if (!moved) track.setPointerCapture(event.pointerId)
    moved = true
    track.classList.add('dragging')
    track.scrollLeft = drag.left - distance
  })
  function endDrag() {
    if (!drag) return
    drag = undefined
    if (!moved) return
    track.classList.remove('dragging')
    move(getIndex(positions()))
    setTimeout(() => { moved = false }, 0)
  }
  track.addEventListener('pointerup', endDrag)
  track.addEventListener('pointercancel', endDrag)
  track.addEventListener('pointerleave', () => { if (!moved) endDrag() })
  slides.forEach(slide => slide.addEventListener('click', () => {
    if (moved) return
    const image = slide.querySelector('img')
    fullImage.src = image.dataset.fullSrc || image.currentSrc || image.src
    fullImage.alt = image.alt
    lightbox.showModal()
  }))
}

const sticky = document.querySelector('.sticky')
const hero = document.querySelector('#inicio')
const obscured = [...document.querySelectorAll('#faq, .offer-section, main .cta')]
let scheduled = false
function updateSticky() {
  scheduled = false
  const viewport = window.innerHeight
  const obscuresActions = obscured.some(section => {
    const bounds = section.getBoundingClientRect()
    return bounds.bottom > 0 && bounds.top < viewport
  })
  sticky.hidden = hero.getBoundingClientRect().bottom > 0 || obscuresActions
}
function scheduleSticky() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(updateSticky)
}
window.addEventListener('scroll', scheduleSticky, { passive: true })
window.addEventListener('resize', scheduleSticky)
updateSticky()

// Only the final offer CTA leaves the page; other CTAs guide the visitor to it.
let offerScrollFrame
for (const link of document.querySelectorAll('[data-scroll-offer]')) {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const offer = document.querySelector('#oferta')
    if (!offer) return
    event.preventDefault()
    cancelAnimationFrame(offerScrollFrame)
    const start = window.scrollY
    const destination = start + offer.getBoundingClientRect().top
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reducedMotion ? 0 : 1600
    const began = performance.now()
    function step(now) {
      const progress = duration ? Math.min(1, (now - began) / duration) : 1
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2
      window.scrollTo({ top: start + (destination - start) * eased, behavior: 'instant' })
      if (progress < 1) offerScrollFrame = requestAnimationFrame(step)
      else { offer.setAttribute('tabindex', '-1'); offer.focus({ preventScroll: true }) }
    }
    offerScrollFrame = requestAnimationFrame(step)
  })
}
