/*
 * Light and dark mode, and sign out, for the admin pages: /helpdesk and /admin/helpwell.
 * Loaded in <head> before anything is drawn, so a dark page never flashes white. The choice is kept
 * under the website's own key (`theme`), so pages on the same address always match.
 */
;(function () {
  var root = document.documentElement
  var system = window.matchMedia('(prefers-color-scheme: dark)')

  function saved() {
    try {
      return localStorage.getItem('theme')
    } catch (e) {
      return null
    }
  }

  function apply(theme) {
    var next = theme === 'light' || theme === 'dark' ? theme : system.matches ? 'dark' : 'light'
    root.setAttribute('data-hw-theme', next)
    root.style.colorScheme = next
  }

  apply(saved())
  system.addEventListener('change', function () {
    apply(saved())
  })
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme') apply(event.newValue)
  })

  function signOutOfSupport(button) {
    button.disabled = true
    fetch('/api/helpdesk-agent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'signout' }),
    })
      .then(function (response) {
        if (!response.ok) throw new Error()
        window.location.assign('/helpdesk/')
      })
      .catch(function () {
        button.disabled = false
        window.alert('You are still signed in. Check your connection and try again.')
      })
  }

  document.addEventListener('click', function (event) {
    var target = event.target instanceof Element ? event.target : null
    if (!target) return
    if (target.closest('[data-wow-theme-toggle]')) {
      var next = root.getAttribute('data-hw-theme') === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch (e) {}
      apply(next)
      return
    }
    var signOut = target.closest('[data-wow-support-sign-out]')
    if (signOut) signOutOfSupport(signOut)
  })
})()
