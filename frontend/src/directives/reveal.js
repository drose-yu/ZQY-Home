export default {
  mounted(el) {
    el.classList.add('reveal')

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target

          if (!entry.isIntersecting) {
            target.classList.remove('is-visible', 'is-static')
            continue
          }

          const fromBelow = entry.boundingClientRect.top >= 0
          target.classList.toggle('is-visible', fromBelow)
          target.classList.toggle('is-static', !fromBelow)
        }
      },
      { rootMargin: '0px 0px -14% 0px', threshold: 0 },
    )

    io.observe(el)
    el._revealObserver = io
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}
