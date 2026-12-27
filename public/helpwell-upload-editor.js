(function () {
  var root = document.getElementById('wow-help-uploads')
  var form = document.getElementById('db-editor')
  if (!root || !form) return

  var MAX_BYTES = Number(root.getAttribute('data-max-bytes') || 4194304)
  var MAX_FILES = Number(root.getAttribute('data-max-files') || 8)
  root.hidden = false

  var input = root.querySelector('[data-wow-help-file-input]')
  var status = root.querySelector('[data-wow-help-upload-status]')
  var progress = root.querySelector('[data-wow-help-upload-progress]')
  var bar = root.querySelector('[data-wow-help-upload-bar]')
  var list = root.querySelector('[data-wow-help-upload-list]')
  var body = form.querySelector('textarea[name="body"]')
  var path = form.getAttribute('data-path') || ''

  // Right under the article text, so its images are visible while editing.
  var bodyField = body && body.closest('.db-field')
  if (bodyField) bodyField.after(root)
  else form.appendChild(root)

  var inArticle = document.createElement('div')
  inArticle.setAttribute('data-wow-help-in-article', '')
  inArticle.style.cssText = 'display:grid;gap:8px;margin-top:12px'
  list.before(inArticle)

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

  function setBody(value) {
    body.value = value
    body.dispatchEvent(new Event('input', { bubbles: true }))
    form.setAttribute('data-helpwell-dirty', '')
  }

  /** The images and uploaded documents the article text uses, in order. The text is the only source. */
  function filesInArticle() {
    var text = body ? body.value : ''
    // Code examples are blanked out, keeping every position the same.
    var scan = text.replace(/```[\s\S]*?(```|$)/g, function (code) {
      return code.replace(/[^\n]/g, ' ')
    })
    var pattern = /(!?)\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g
    var found = []
    var match
    while ((match = pattern.exec(scan))) {
      var image = match[1] === '!'
      var url = match[3]
      // Videos use the image syntax too; ordinary links are not files.
      if (image && /youtube\.com|youtu\.be|vimeo\.com|loom\.com|wistia\.|\.mp4($|\?)/i.test(url)) continue
      if (!image && url.indexOf('/uploads/') === -1) continue
      found.push({ image: image, name: match[2], url: url, raw: match[0], start: match.index })
    }
    return found
  }

  /** Find the same file again: the text may have changed since its row was drawn. */
  function locate(item, position) {
    var files = filesInArticle()
    if (files[position] && files[position].raw === item.raw) return files[position]
    return files.filter(function (file) {
      return file.raw === item.raw
    })[0]
  }

  function removeFile(item, position) {
    var current = locate(item, position)
    if (!current) return
    var original = body.value
    var before = original.slice(0, current.start)
    var after = original.slice(current.start + current.raw.length)
    var alone = /(^|\n)[ \t]*$/.test(before) && /^[ \t]*(\n|$)/.test(after)
    if (alone) {
      before = before.replace(/\s+$/, '')
      after = after.replace(/^\s+/, '')
      if (before && after) before += '\n\n'
    }
    var changed = before + after
    setBody(changed)
    say('Removed from the article. Save to keep this change. ')
    var undo = document.createElement('button')
    undo.type = 'button'
    undo.className = 'db-btn'
    undo.textContent = 'Undo'
    undo.addEventListener('click', function () {
      if (body.value === changed) setBody(original)
      else insert(item.raw)
      say('Put back into the article.')
    })
    status.appendChild(undo)
  }

  function replaceFile(item, position) {
    if (active) {
      say('Wait for the current upload to finish, then try again.')
      return
    }
    var picker = document.createElement('input')
    picker.type = 'file'
    picker.accept = item.image ? 'image/png,image/jpeg,image/gif,image/webp' : input.accept
    picker.addEventListener('change', function () {
      var file = picker.files && picker.files[0]
      if (!file || active) return
      if (file.size > MAX_BYTES) {
        say(tooBig(file))
        return
      }
      active = true
      sendFile(file, file.name, function (reason, uploaded) {
        active = false
        setProgress(null)
        if (reason || !uploaded[0]) {
          say('Not replaced. ' + (reason || 'The upload failed.'))
        } else {
          var current = locate(item, position)
          if (current) {
            setBody(
              body.value.slice(0, current.start) +
                uploaded[0].markdown +
                body.value.slice(current.start + current.raw.length),
            )
          } else {
            insert(uploaded[0].markdown)
          }
          say('Replaced. Save the article to keep this change.')
        }
        // Files chosen while this one was uploading.
        if (queue.length) uploadFiles(queue.splice(0))
      })
    })
    picker.click()
  }

  function rowButton(label, item, action) {
    var button = document.createElement('button')
    button.type = 'button'
    button.className = 'db-btn'
    button.textContent = label
    button.setAttribute('aria-label', label + ' ' + (item.name || 'file'))
    button.addEventListener('click', action)
    return button
  }

  var drawn = null
  function drawFiles() {
    var files = filesInArticle()
    var key = files
      .map(function (file) {
        return file.raw
      })
      .join('\n')
    if (key === drawn) return
    drawn = key
    inArticle.textContent = ''
    if (!files.length) return
    var heading = document.createElement('p')
    heading.style.cssText = 'margin:0;font:400 14px/1.4 Outfit,sans-serif;color:#171717'
    heading.textContent = 'In this article'
    inArticle.appendChild(heading)
    files.forEach(function (item, position) {
      var row = document.createElement('div')
      row.style.cssText =
        'display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:8px;border:1px solid #1717171a;border-radius:8px'
      if (item.image) {
        var img = document.createElement('img')
        img.src = item.url
        img.alt = item.name
        img.style.cssText =
          'width:96px;height:96px;object-fit:contain;border-radius:6px;background:#ededed;font-size:12px'
        row.appendChild(img)
      }
      var link = document.createElement('a')
      link.href = item.url
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = item.name || (item.image ? 'Image' : 'File')
      link.style.cssText =
        'flex:1 1 120px;min-width:0;overflow-wrap:anywhere;color:#615cce;font:300 13px/1.4 Outfit,sans-serif'
      row.appendChild(link)
      row.appendChild(
        rowButton('Replace', item, function () {
          replaceFile(item, position)
        }),
      )
      row.appendChild(
        rowButton('Remove', item, function () {
          removeFile(item, position)
        }),
      )
      inArticle.appendChild(row)
    })
  }

  function failedRow(file, reason) {
    var row = document.createElement('div')
    row.style.cssText =
      'display:flex;gap:10px;align-items:center;padding:8px;border:1px solid #b3261e55;border-radius:8px;font:300 13px/1.4 Outfit,sans-serif'
    var text = document.createElement('div')
    text.style.cssText = 'min-width:0;flex:1;overflow-wrap:anywhere'
    text.textContent = file.name + ': ' + reason
    var retry = document.createElement('button')
    retry.type = 'button'
    retry.className = 'db-btn'
    retry.textContent = 'Retry'
    retry.addEventListener('click', function () {
      row.remove()
      uploadFiles([file])
    })
    row.appendChild(text)
    row.appendChild(retry)
    list.appendChild(row)
  }

  /** One request per file, like the ticket form: a failed file never takes the others with it. */
  function sendFile(file, label, done) {
    var data = new FormData()
    data.append('files', file, file.name)
    if (path) data.append('path', path)
    var xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/help/admin/files')
    xhr.withCredentials = true
    xhr.upload.onprogress = function (event) {
      if (!event.lengthComputable) return
      var percent = Math.round((event.loaded / event.total) * 100)
      setProgress(percent)
      say(
        percent < 100
          ? 'Uploading ' + label + ' ' + percent + '%'
          : 'Saving ' + label + ' on the media server. Large files can take a minute…',
      )
    }
    xhr.onload = function () {
      var payload = {}
      try {
        payload = JSON.parse(xhr.responseText || '{}')
      } catch (e) {}
      if (xhr.status < 200 || xhr.status >= 300) {
        done(payload.error || 'The upload failed.')
        return
      }
      done(null, payload.attachments || [])
    }
    xhr.onerror = function () {
      done('The upload failed. Check your connection.')
    }
    setProgress(0)
    say('Uploading ' + label + ' 0%')
    xhr.send(data)
  }

  var queue = []
  var active = false
  var total = 0
  var finished = 0
  var failed = 0

  function tooBig(file) {
    return file.name + ' is too big. Each file must be ' + Math.round(MAX_BYTES / 1024 / 1024) + ' MB or smaller.'
  }

  function next() {
    var file = queue.shift()
    if (!file) {
      active = false
      setProgress(null)
      say(
        failed
          ? failed + ' of ' + total + (total === 1 ? ' file' : ' files') + ' did not upload. Press Retry to try again.'
          : 'Uploaded. Save the article to keep the inserted files.',
      )
      return
    }
    var label = total > 1 ? file.name + ' (' + (finished + 1) + ' of ' + total + ')' : file.name
    sendFile(file, label, function (reason, uploaded) {
      finished += 1
      if (reason) {
        failed += 1
        failedRow(file, reason)
      } else {
        uploaded.forEach(function (item) {
          insert(item.markdown)
        })
      }
      next()
    })
  }

  function uploadFiles(files) {
    if (!files.length) return
    if (files.length > MAX_FILES) {
      say('Upload at most ' + MAX_FILES + ' files at a time.')
      return
    }
    for (var i = 0; i < files.length; i++) {
      if (files[i].size > MAX_BYTES) {
        say(tooBig(files[i]))
        return
      }
    }
    queue = queue.concat(files)
    if (active) {
      total += files.length
      return
    }
    active = true
    total = queue.length
    finished = 0
    failed = 0
    next()
  }

  if (input) {
    input.addEventListener('change', function () {
      var files = Array.prototype.slice.call(input.files || [])
      input.value = ''
      uploadFiles(files)
    })
  }

  if (body) body.addEventListener('input', drawFiles)
  drawFiles()
})()
