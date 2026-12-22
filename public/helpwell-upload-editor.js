(function () {
  var root = document.getElementById('wow-help-uploads')
  var form = document.getElementById('db-editor')
  if (!root || !form) return

  var MAX_BYTES = Number(root.getAttribute('data-max-bytes') || 4194304)
  var MAX_FILES = Number(root.getAttribute('data-max-files') || 8)
  root.hidden = false
  form.appendChild(root)

  var input = root.querySelector('[data-wow-help-file-input]')
  var status = root.querySelector('[data-wow-help-upload-status]')
  var progress = root.querySelector('[data-wow-help-upload-progress]')
  var bar = root.querySelector('[data-wow-help-upload-bar]')
  var list = root.querySelector('[data-wow-help-upload-list]')
  var body = form.querySelector('textarea[name="body"]')
  var path = form.getAttribute('data-path') || ''

  function say(text) {
    if (status) status.textContent = text || ''
  }

  function setProgress(value) {
    if (!progress || !bar) return
    if (value == null) {
      progress.hidden = true
      bar.style.width = '0'
      return
    }
    progress.hidden = false
    bar.style.width = Math.max(0, Math.min(100, value)) + '%'
  }

  function insert(markdown) {
    if (!body) return
    if (body.helpwellEditor && body.helpwellEditor.insert) {
      body.helpwellEditor.insert(markdown)
      return
    }
    var start = body.selectionStart || 0
    var end = body.selectionEnd || start
    var before = body.value.slice(0, start)
    var after = body.value.slice(end)
    var lead = before && !/\n$/.test(before) ? '\n\n' : ''
    var tail = after && !/^\n/.test(after) ? '\n\n' : ''
    body.value = before + lead + markdown + tail + after
    body.dispatchEvent(new Event('input', { bubbles: true }))
    form.setAttribute('data-helpwell-dirty', '')
  }

  function preview(item) {
    var row = document.createElement('div')
    row.style.cssText =
      'display:flex;gap:10px;align-items:center;padding:8px;border:1px solid #1717171a;border-radius:8px'
    if (item.kind === 'image') {
      var img = document.createElement('img')
      img.src = item.url
      img.alt = item.name || ''
      img.style.cssText =
        'width:56px;height:56px;object-fit:cover;border-radius:6px;background:#ededed'
      row.appendChild(img)
    }
    var meta = document.createElement('div')
    meta.style.cssText = 'min-width:0;flex:1;font:300 13px/1.4 Outfit,sans-serif'
    var title = document.createElement('div')
    title.textContent = item.name || 'File'
    var link = document.createElement('a')
    link.href = item.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = item.kind === 'image' ? 'Insert image' : 'Insert link'
    link.style.color = '#615cce'
    link.addEventListener('click', function (event) {
      event.preventDefault()
      insert(item.markdown)
      say('Inserted into the article. Save to keep it.')
    })
    meta.appendChild(title)
    meta.appendChild(link)
    row.appendChild(meta)
    list.appendChild(row)
  }

  function loadExisting() {
    if (!path) return
    var url = '/api/help/admin/files?path=' + encodeURIComponent(path)
    fetch(url, { credentials: 'same-origin' })
      .then(function (response) {
        return response.ok ? response.json() : { attachments: [] }
      })
      .then(function (data) {
        ;(data.attachments || []).forEach(preview)
      })
      .catch(function () {})
  }

  function uploadFiles(files) {
    if (!files.length) return
    if (files.length > MAX_FILES) {
      say('Upload at most ' + MAX_FILES + ' files at a time.')
      return
    }
    for (var i = 0; i < files.length; i++) {
      if (files[i].size > MAX_BYTES) {
        say('Each file must be ' + Math.round(MAX_BYTES / 1024 / 1024) + ' MB or smaller.')
        return
      }
    }
    var data = new FormData()
    files.forEach(function (file) {
      data.append('files', file, file.name)
    })
    if (path) data.append('path', path)
    var xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/help/admin/files')
    xhr.withCredentials = true
    xhr.upload.onprogress = function (event) {
      if (!event.lengthComputable) return
      setProgress(Math.round((event.loaded / event.total) * 100))
      say('Uploading ' + Math.round((event.loaded / event.total) * 100) + '%')
    }
    xhr.onload = function () {
      setProgress(null)
      var payload = {}
      try {
        payload = JSON.parse(xhr.responseText || '{}')
      } catch (e) {}
      if (xhr.status < 200 || xhr.status >= 300) {
        say(payload.error || 'The upload failed.')
        return
      }
      ;(payload.attachments || []).forEach(function (item) {
        preview(item)
        insert(item.markdown)
      })
      say('Uploaded. Save the article to keep the inserted files.')
    }
    xhr.onerror = function () {
      setProgress(null)
      say('The upload failed. Check your connection.')
    }
    setProgress(0)
    say('Uploading…')
    xhr.send(data)
  }

  if (input) {
    input.addEventListener('change', function () {
      var files = Array.prototype.slice.call(input.files || [])
      input.value = ''
      uploadFiles(files)
    })
  }

  loadExisting()
})()
