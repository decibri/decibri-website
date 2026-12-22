// Decibri Docs Shared Sidebar Navigation
(function () {
  var path = window.location.pathname;

  // Match: exact-path with trailing-slash tolerance.
  function isActive(href) {
    if (path === href) return true;
    if (path === href + '/') return true;
    var shortHref = href.replace('/docs/', '/');
    if (path === shortHref || path === shortHref + '/') return true;
    return false;
  }

  // True if the current path is the given href OR a descendant of it.
  // Used to auto-expand the ancestor chain of the current page.
  function isAncestorOrSelf(href) {
    if (isActive(href)) return true;
    if (path.indexOf(href + '/') === 0) return true;
    var shortHref = href.replace('/docs/', '/');
    if (path.indexOf(shortHref + '/') === 0) return true;
    return false;
  }

  // True if href is an immediate child of the current path (exactly one URL
  // segment deeper). Used so landing pages auto-expand their direct children,
  // revealing the next navigation layer but not drilling further.
  function isImmediateChildOfCurrent(href) {
    var base = path;
    if (base.length > 1 && base.charAt(base.length - 1) === '/') {
      base = base.substring(0, base.length - 1);
    }
    var prefix = base + '/';
    if (href.indexOf(prefix) === 0) {
      var rem = href.substring(prefix.length);
      if (rem.length > 0 && rem.indexOf('/') === -1) return true;
    }
    return false;
  }

  // Top-level spine sections that should render expanded on every page so the
  // primary navigation stays visible regardless of where the user is.
  function isAlwaysExpanded(href) {
    return href === '/docs/integrations' || href === '/docs/apis' || href === '/docs/audio';
  }

  var CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 18 15 12 9 6"></polyline></svg>';

  // GitHub octocat path, shared by the sidebar GitHub button and the footer badge.
  var GITHUB_ICON_PATH = '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>';

  function link(href, label) {
    return '<a href="' + href + '" class="sidebar-link' + (isActive(href) ? ' active' : '') + '">' + label + '</a>';
  }

  // Expandable group: parent label is itself a link (to the section's landing page);
  // a separate chevron button toggles expand/collapse. Auto-expanded when the current
  // URL is inside this section.
  function group(href, label, childrenHtml, labelClass, extraAttrs) {
    var expanded = isAncestorOrSelf(href) || isImmediateChildOfCurrent(href) || isAlwaysExpanded(href);
    var active = isActive(href);
    return '<div class="expandable" data-expanded="' + expanded + '">' +
      '<div class="expandable-header">' +
        '<a href="' + href + '" class="' + labelClass + (active ? ' active' : '') + '"' + (extraAttrs || '') + '>' + label + '</a>' +
        '<button class="expandable-chevron" type="button" aria-expanded="' + expanded + '" aria-label="Toggle ' + label + '">' + CHEVRON + '</button>' +
      '</div>' +
      '<div class="expandable-children">' + childrenHtml + '</div>' +
    '</div>';
  }

  // ========== DESKTOP SIDEBAR ==========

  var sttChildren =
      link('/docs/integrations/stt/assemblyai',         'AssemblyAI')
    + link('/docs/integrations/stt/aws-transcribe',     'AWS Transcribe')
    + link('/docs/integrations/stt/azure',              'Azure AI Speech')
    + link('/docs/integrations/stt/deepgram',           'Deepgram')
    + link('/docs/integrations/stt/google',             'Google Cloud Speech-to-Text')
    + link('/docs/integrations/stt/mistral-voxtral',    'Mistral Voxtral')
    + link('/docs/integrations/stt/openai',             'OpenAI')
    + link('/docs/integrations/stt/sherpa-onnx',        'Sherpa-ONNX')
    + link('/docs/integrations/stt/whisper-cpp',        'Whisper.cpp');

  var vadChildren = link('/docs/integrations/vad/silero', 'Silero');
  var kwsChildren = link('/docs/integrations/kws/sherpa-onnx', 'Sherpa-ONNX');
  var ttsChildren = link('/docs/integrations/tts/sherpa-onnx', 'Sherpa-ONNX');

  // Nested subsections (STT/TTS/VAD/KWS) use a smaller label style.
  var subsectionStyle = ' style="font-size:10px;letter-spacing:1px"';

  var integrationsChildren =
      group('/docs/integrations/stt', 'Speech-to-text (STT)',         sttChildren, 'sidebar-subsection-title-link', subsectionStyle)
    + group('/docs/integrations/tts', 'Text-to-speech (TTS)',         ttsChildren, 'sidebar-subsection-title-link', subsectionStyle)
    + group('/docs/integrations/vad', 'Voice activity detection (VAD)', vadChildren, 'sidebar-subsection-title-link', subsectionStyle)
    + group('/docs/integrations/kws', 'Keyword spotting (KWS)',       kwsChildren, 'sidebar-subsection-title-link', subsectionStyle);

  var audioChildren =
      link('/docs/audio/ace', 'Audio Conditioning Engine (ACE)')
    + link('/docs/audio/aec', 'Acoustic Echo Cancellation (AEC)')
    + link('/docs/audio/afp', 'Audio File Processor (AFP)');

  var apisChildren =
      link('/docs/apis/python',  'Python')
    + link('/docs/apis/node',    'Node.js')
    + link('/docs/apis/browser', 'Browser')
    + link('/docs/apis/cli',     'CLI');

  var html = ''
    + '<div class="sidebar-header">'
    +   '<a href="/docs/" class="sidebar-logo" aria-label="Decibri docs"><svg width="173.49312" height="32" viewBox="0 0 173.49312 32" aria-hidden="true" focusable="false"><g transform="matrix(.26666666 0 0 .26666666 13.52 16)"><path class="logo-accent" d="M-46.699219-12a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-16a4 4 0 0 0-4-4z"/><path class="logo-accent" d="M-33.300781-25.300781a4 4 0 0 0-4 4v42.601562a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-42.601562a4 4 0 0 0-4-4z"/><path class="logo-accent" d="M-20-52a4 4 0 0 0-4 4v96a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-96a4 4 0 0 0-4-4z"/><path class="logo-accent" d="M-6.6992187-36a4 4 0 0 0-4.0000003 4v64a4 4 0 0 0 4.0000003 4 4 4 0 0 0 3.9999999-4v-64a4 4 0 0 0-3.9999999-4z"/><path class="logo-accent" d="M6.6992187-60a4 4 0 0 0-3.9999999 4v112a4 4 0 0 0 3.9999999 4 4 4 0 0 0 4.0000003-4v-112a4 4 0 0 0-4.0000003-4z"/><path class="logo-accent" d="M20-22.699219a4 4 0 0 0-4 4v37.398438a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-37.398438a4 4 0 0 0-4-4z"/><path class="logo-accent" d="M33.300781-41.300781a4 4 0 0 0-4 4v74.601562a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-74.601562a4 4 0 0 0-4-4z"/><path class="logo-accent" d="M46.699219-12a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-16a4 4 0 0 0-4-4z"/></g><path class="logo-text" fill-rule="evenodd" d="M40.778191 22.826914q-1.7272 0-3.0226-.8128-1.2954-.8128-2.0066-2.3114-.7112-1.524-.7112-3.5306 0-2.032.7112-3.5306.7112-1.4986 2.0066-2.3114 1.2954-.8128 3.0226-.8128 1.27 0 2.2606.5334.9906.5334 1.6256 1.524v-6.8325999h3.200399v17.7799999h-3.047999l-.1016-1.8288q-.635 1.016-1.651 1.5748-.9906.5588-2.286.5588zm.8128-2.921q.8636 0 1.524-.4318.6858-.4572 1.0922-1.2446.4064-.8128.4572-1.8288v-.4572q-.0508-1.016-.4572-1.8034-.4064-.7874-1.0922-1.2192-.6604-.4572-1.5494-.4572-.9398 0-1.6764.4826-.7112.4572-1.1176 1.2954-.4064.8382-.4064 1.9304 0 1.0922.4064 1.9304.4318.8382 1.143 1.3208.7366.4826 1.6764.4826zm14.706596 2.921q-1.8796 0-3.3274-.8382-1.4478-.8636-2.286-2.3622-.8128-1.4986-.8128-3.4544 0-1.9558.8382-3.4544.8636-1.4986 2.3368-2.3368 1.4732-.8636 3.4036-.8636 1.6764 0 3.0734.889 1.397.8636 2.2352 2.54.8382 1.6764.8382 4.064h-9.3726q.127 1.3462 1.1176 2.159.9906.7874 2.2606.7874 1.0922 0 1.778-.4572.6858-.4826 1.0668-1.2192l2.8448 1.143q-.508 1.0414-1.3716 1.8288-.8382.762-2.0066 1.1684-1.143.4064-2.6162.4064zm-2.921-8.2296h5.7404q-.0762-.8128-.508-1.3208-.4318-.5334-1.0414-.7874-.6096-.254-1.2192-.254-.5842 0-1.2446.254-.6604.2286-1.143.762-.4826.508-.5842 1.3462zm17.043387 8.2296q-1.955799 0-3.505199-.8382-1.524-.8636-2.3876-2.3622-.8636-1.524-.8636-3.4544 0-1.9558.8636-3.4544.8636-1.4986 2.3622-2.3368 1.524-.8636 3.479799-.8636 1.905 0 3.4544.9398 1.5748.9144 2.286 2.667l-2.9718 1.0922q-.381-.762-1.1684-1.2192-.762-.4826-1.7272-.4826-.990599 0-1.727199.4826-.7366.4572-1.1684 1.2954-.4064.8128-.4064 1.8796 0 1.0668.4318 1.905.4318.8128 1.1684 1.2954.762.4572 1.752599.4572.9652 0 1.7272-.4826.7874-.508 1.143-1.3462l3.0226 1.0922q-.7366 1.778-2.286 2.7686-1.5494.9652-3.4798.9652zm7.721603-.3048v-12.7h3.2004v12.7zm1.6002-14.859q-.7366 0-1.2954-.5588-.5588-.5588-.5588-1.2953999 0-.762.5588-1.2954.5588-.5588 1.2954-.5588.762 0 1.2954.5588.5588.5334.5588 1.2954 0 .7365999-.5588 1.2953999-.5334.5588-1.2954.5588z"/><path class="logo-accent" fill-rule="evenodd" d="M91.32416 22.826914q-1.2954 0-2.286-.5588-.9906-.5588-1.6256-1.5748l-.127 1.8288h-3.0226v-17.7799999h3.175v6.8579999q.6604-1.016 1.6256-1.5494.9906-.5334 2.2606-.5334 1.7526 0 3.048.8128 1.2954.8128 1.9812 2.3114.7112 1.4986.7112 3.5306 0 2.0066-.7112 3.5306-.6858 1.4986-1.9812 2.3114-1.2954.8128-3.048.8128zm-.7874-2.921q.9398 0 1.651-.4826.7366-.4826 1.143-1.3208.4318-.8382.4318-1.9304 0-1.0922-.4064-1.9304-.4064-.8382-1.143-1.2954-.7112-.4826-1.651-.4826-.9144 0-1.6256.4826-.6858.4572-1.0922 1.2954-.4064.8382-.4064 1.9304 0 1.0922.381 1.9304.4064.8382 1.0922 1.3208.7112.4826 1.6256.4826zm8.585182 2.6162v-12.7h3.174998v2.3114q.7874-1.1938 2.0066-1.778 1.2192-.5842 2.4892-.5842v3.0734q-1.143 0-2.1844.3048-1.016.3048-1.6764.9652-.635.635-.635 1.7018v6.7056zm9.423418 0v-12.7h3.2004v12.7zm1.6002-14.859q-.7366 0-1.2954-.5588-.5588-.5588-.5588-1.2953999 0-.762.5588-1.2954.5588-.5588 1.2954-.5588.762 0 1.2954.5588.5588.5334.5588 1.2954 0 .7365999-.5588 1.2953999-.5334.5588-1.2954.5588z"/><path class="logo-text" fill-rule="evenodd" d="M125.51255 22.826914q-1.7272 0-3.0226-.8128-1.2954-.8128-2.0066-2.3114-.7112-1.524-.7112-3.5306 0-2.032.7112-3.5306.7112-1.4986 2.0066-2.3114 1.2954-.8128 3.0226-.8128 1.27 0 2.2606.5334.9906.5334 1.6256 1.524v-6.8325999h3.2004v17.7799999h-3.048l-.1016-1.8288q-.635 1.016-1.651 1.5748-.9906.5588-2.286.5588zm.8128-2.921q.8636 0 1.524-.4318.6858-.4572 1.0922-1.2446.4064-.8128.4572-1.8288v-.4572q-.0508-1.016-.4572-1.8034-.4064-.7874-1.0922-1.2192-.6604-.4572-1.5494-.4572-.9398 0-1.6764.4826-.7112.4572-1.1176 1.2954-.4064.8382-.4064 1.9304 0 1.0922.4064 1.9304.4318.8382 1.143 1.3208.7366.4826 1.6764.4826zm14.9098 2.921q-1.9304 0-3.429-.8382-1.4986-.8636-2.3622-2.3622-.8382-1.4986-.8382-3.4544 0-1.9558.8382-3.4544.8382-1.4986 2.3368-2.3368 1.4986-.8636 3.4036-.8636 1.9304 0 3.429.8636 1.4986.8382 2.3368 2.3368.8382 1.4986.8382 3.4544 0 1.9558-.8382 3.4544-.8382 1.4986-2.3368 2.3622-1.4732.8382-3.3782.8382zm0-2.9464q.9652 0 1.7018-.4572.7366-.4826 1.143-1.3208.4318-.8382.4318-1.9304 0-1.0922-.4318-1.9304-.4064-.8382-1.1684-1.2954-.7366-.4826-1.7272-.4826-.9652 0-1.7272.4826-.7366.4572-1.1684 1.2954-.4064.8382-.4064 1.9304 0 1.0922.4318 1.9304.4318.8128 1.1938 1.2954.762.4826 1.7272.4826zm14.63038 2.9464q-1.9558 0-3.5052-.8382-1.524-.8636-2.3876-2.3622-.8636-1.524-.8636-3.4544 0-1.9558.8636-3.4544.8636-1.4986 2.3622-2.3368 1.524-.8636 3.4798-.8636 1.905 0 3.4544.9398 1.5748.9144 2.286 2.667l-2.9718 1.0922q-.381-.762-1.1684-1.2192-.762-.4826-1.7272-.4826-.9906 0-1.7272.4826-.7366.4572-1.1684 1.2954-.4064.8128-.4064 1.8796 0 1.0668.4318 1.905.4318.8128 1.1684 1.2954.762.4572 1.7526.4572.9652 0 1.7272-.4826.7874-.508 1.143-1.3462l3.0226 1.0922q-.7366 1.778-2.286 2.7686-1.5494.9652-3.4798.9652zm12.2428 0q-1.2446 0-2.3114-.3556-1.0668-.381-1.8542-1.0668-.7874-.7112-1.2446-1.7018l2.7432-1.27q.381.635 1.0668 1.0922.6858.4572 1.5748.4572.889 0 1.3716-.254.508-.2794.508-.7874 0-.4826-.4064-.7366-.381-.254-1.0668-.4064l-1.1938-.3048q-1.8034-.4826-2.8448-1.524-1.0414-1.0414-1.0414-2.3876 0-1.9558 1.2446-2.9972 1.2446-1.0668 3.556-1.0668 1.1938 0 2.2098.3556 1.016.3556 1.7272.9906.7366.6096 1.016 1.4478l-2.6416 1.2192q-.2032-.5588-.9144-.8636-.6858-.3302-1.4224-.3302-.7366 0-1.143.3302-.4064.3048-.4064.8382 0 .3556.381.6096.381.2286 1.0922.4064l1.6002.4064q1.2446.3048 2.0066.9652.762.6604 1.1176 1.4732.3556.8128.3556 1.6256 0 1.143-.6858 2.0066-.6604.8636-1.8034 1.3462-1.143.4826-2.5908.4826z"/></svg></a>'
    +   '<div class="sidebar-actions">'
    +     '<a href="https://github.com/decibri" class="sidebar-github" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">' + GITHUB_ICON_PATH + '</svg></a>'
    +     '<button class="sidebar-theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme" title="Toggle theme">'
    +       '<svg class="icon-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    +       '<svg class="icon-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
    +     '</button>'
    +   '</div>'
    + '</div>'

    + '<nav class="sidebar-nav">'

    // Introduction (single link, not expandable)
    +   '<div class="sidebar-section">'
    +     '<a href="/docs/" class="sidebar-top-link' + (isActive('/docs/') ? ' active' : '') + '">Introduction</a>'
    +   '</div>'

    // Getting started (single link, not expandable)
    +   '<div class="sidebar-section">'
    +     '<a href="/docs/getting-started" class="sidebar-top-link' + (isActive('/docs/getting-started') ? ' active' : '') + '">Getting started</a>'
    +   '</div>'

    // Audio Processing
    +   '<div class="sidebar-section">'
    +     group('/docs/audio', 'Audio Processing', audioChildren, 'sidebar-section-title-link')
    +   '</div>'

    // Integrations
    +   '<div class="sidebar-section">'
    +     group('/docs/integrations', 'Integrations', integrationsChildren, 'sidebar-section-title-link')
    +   '</div>'

    // APIs
    +   '<div class="sidebar-section">'
    +     group('/docs/apis', 'APIs', apisChildren, 'sidebar-section-title-link')
    +   '</div>'

    + '</nav>'

    + '<div class="sidebar-back">'
    +   '<a href="/">'
    +     '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>'
    +     'Back to decibri.com'
    +   '</a>'
    + '</div>';

  // ========== MOBILE MENU (same expandable tree, mobile styling) ==========

  function mlink(href, label) {
    return '<a href="' + href + '" class="mobile-menu-link' + (isActive(href) ? ' active' : '') + '" onclick="toggleMobileMenu()">' + label + '</a>';
  }

  function mgroup(href, label, childrenHtml, labelClass) {
    var expanded = isAncestorOrSelf(href);
    var active = isActive(href);
    return '<div class="expandable mobile-expandable" data-expanded="' + expanded + '">' +
      '<div class="expandable-header">' +
        '<a href="' + href + '" class="' + labelClass + (active ? ' active' : '') + '" onclick="toggleMobileMenu()">' + label + '</a>' +
        '<button class="expandable-chevron" type="button" aria-expanded="' + expanded + '" aria-label="Toggle ' + label + '">' + CHEVRON + '</button>' +
      '</div>' +
      '<div class="expandable-children">' + childrenHtml + '</div>' +
    '</div>';
  }

  var mSttChildren =
      mlink('/docs/integrations/stt/assemblyai',         'AssemblyAI')
    + mlink('/docs/integrations/stt/aws-transcribe',     'AWS Transcribe')
    + mlink('/docs/integrations/stt/azure',              'Azure AI Speech')
    + mlink('/docs/integrations/stt/deepgram',           'Deepgram')
    + mlink('/docs/integrations/stt/google',             'Google Cloud Speech-to-Text')
    + mlink('/docs/integrations/stt/mistral-voxtral',    'Mistral Voxtral')
    + mlink('/docs/integrations/stt/openai',             'OpenAI')
    + mlink('/docs/integrations/stt/sherpa-onnx',        'Sherpa-ONNX')
    + mlink('/docs/integrations/stt/whisper-cpp',        'Whisper.cpp');

  var mVadChildren = mlink('/docs/integrations/vad/silero', 'Silero');
  var mKwsChildren = mlink('/docs/integrations/kws/sherpa-onnx', 'Sherpa-ONNX');
  var mTtsChildren = mlink('/docs/integrations/tts/sherpa-onnx', 'Sherpa-ONNX');

  var mIntegrationsChildren =
      mgroup('/docs/integrations/stt', 'Speech-to-text (STT)',         mSttChildren, 'mobile-menu-subsection-link')
    + mgroup('/docs/integrations/tts', 'Text-to-speech (TTS)',         mTtsChildren, 'mobile-menu-subsection-link')
    + mgroup('/docs/integrations/vad', 'Voice activity detection (VAD)', mVadChildren, 'mobile-menu-subsection-link')
    + mgroup('/docs/integrations/kws', 'Keyword spotting (KWS)',       mKwsChildren, 'mobile-menu-subsection-link');

  var mAudioChildren =
      mlink('/docs/audio/ace', 'Audio Conditioning Engine (ACE)')
    + mlink('/docs/audio/aec', 'Acoustic Echo Cancellation (AEC)')
    + mlink('/docs/audio/afp', 'Audio File Processor (AFP)');

  var mApisChildren =
      mlink('/docs/apis/python',  'Python')
    + mlink('/docs/apis/node',    'Node.js')
    + mlink('/docs/apis/browser', 'Browser')
    + mlink('/docs/apis/cli',     'CLI');

  var mobileMenuHtml = ''
    + '<button class="mobile-menu-close" type="button" aria-label="Close menu" onclick="toggleMobileMenu()">'
    +   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    + '</button>'
    + '<a href="/docs/" class="mobile-menu-link' + (isActive('/docs/') ? ' active' : '') + '" onclick="toggleMobileMenu()">Introduction</a>'
    + '<a href="/docs/getting-started" class="mobile-menu-link' + (isActive('/docs/getting-started') ? ' active' : '') + '" onclick="toggleMobileMenu()">Getting started</a>'
    + mgroup('/docs/audio', 'Audio Processing', mAudioChildren, 'mobile-menu-section-link')
    + mgroup('/docs/integrations', 'Integrations', mIntegrationsChildren, 'mobile-menu-section-link')
    + mgroup('/docs/apis',         'APIs',         mApisChildren,         'mobile-menu-section-link')
    + '<div class="mobile-menu-divider"></div>'
    + '<a href="/" class="mobile-menu-link">Back to decibri.com</a>';

  // ========== UNIVERSAL FOOTER ==========
  // Injected into each page's existing <footer class="doc-footer"> so all
  // docs pages share the same centered footer as the root pages. Future
  // legal links (Terms of Use, Cookies Policy) are one-line <a> inserts in
  // the footer-legal row; the CSS separator handles the divider.

  function injectFooter() {
    var footer = document.querySelector('footer.doc-footer');
    if (!footer) return;
    footer.innerHTML = ''
      + '<div class="footer-badges">'
      +   '<a href="https://github.com/decibri" class="footer-badge" target="_blank" rel="noopener noreferrer" aria-label="Decibri on GitHub"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">' + GITHUB_ICON_PATH + '</svg></a>'
      +   '<a href="https://www.linkedin.com/company/decibri" class="footer-badge" target="_blank" rel="noopener noreferrer" aria-label="Decibri on LinkedIn"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>'
      +   '<a href="https://www.reddit.com/r/Decibri/" class="footer-badge" target="_blank" rel="noopener noreferrer" aria-label="Decibri on Reddit"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><mask id="reddit-face-mask"><rect width="256" height="256" fill="#fff"/><path fill="#000" d="m154.04,60.36c2.22,9.41,10.67,16.42,20.76,16.42,11.78,0,21.33-9.55,21.33-21.33s-9.55-21.33-21.33-21.33c-10.3,0-18.89,7.3-20.89,17.01-17.25,1.85-30.72,16.48-30.72,34.21,0,.04,0,.07,0,.11-18.76.79-35.89,6.13-49.49,14.56-5.05-3.91-11.39-6.24-18.27-6.24-16.51,0-29.89,13.38-29.89,29.89,0,11.98,7.04,22.3,17.21,27.07.99,34.7,38.8,62.61,85.31,62.61s84.37-27.94,85.31-62.67c10.09-4.8,17.07-15.09,17.07-27,0-16.51-13.38-29.89-29.89-29.89-6.85,0-13.16,2.31-18.2,6.19-13.72-8.49-31.04-13.83-49.99-14.54,0-.03,0-.05,0-.08,0-12.7,9.44-23.24,21.68-24.97Zm-81.54,82.27c.5-10.84,7.7-19.16,16.07-19.16s14.77,8.79,14.27,19.63c-.5,10.84-6.75,14.78-15.13,14.78s-15.71-4.41-15.21-15.25Zm95.06-19.16c8.38,0,15.58,8.32,16.07,19.16.5,10.84-6.84,15.25-15.21,15.25s-14.63-3.93-15.13-14.78c-.5-10.84,5.89-19.63,14.27-19.63Zm-9.96,44.24c1.57.16,2.57,1.79,1.96,3.25-5.15,12.31-17.31,20.96-31.5,20.96s-26.34-8.65-31.5-20.96c-.61-1.46.39-3.09,1.96-3.25,9.2-.93,19.15-1.44,29.54-1.44s20.33.51,29.54,1.44Z"/></mask><path mask="url(#reddit-face-mask)" d="m128,0h0C57.31,0,0,57.31,0,128h0c0,35.35,14.33,67.35,37.49,90.51l-24.38,24.38c-4.84,4.84-1.41,13.11,5.43,13.11h109.46s0,0,0,0c70.69,0,128-57.31,128-128h0C256,57.31,198.69,0,128,0Z"/></svg></a>'
      + '</div>'
      + '<div class="footer-legal">'
      +   '<a href="/privacy">Privacy Policy</a>'
      + '</div>'
      + '<p class="footer-copyright">Copyright &copy; 2026 Decibri</p>';
  }

  // ========== DOM INJECTION & WIRING ==========

  var sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.innerHTML = html;

  var mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenu) mobileMenu.innerHTML = mobileMenuHtml;

  injectFooter();

  // Wire every chevron: clicking it toggles expand state of its nearest .expandable ancestor.
  // Text-label clicks (the <a>) navigate normally; no JS interception.
  var chevrons = document.querySelectorAll('.expandable-chevron');
  for (var i = 0; i < chevrons.length; i++) {
    chevrons[i].addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var group = this.closest('.expandable');
      if (!group) return;
      var now = group.getAttribute('data-expanded') === 'true';
      group.setAttribute('data-expanded', now ? 'false' : 'true');
      this.setAttribute('aria-expanded', now ? 'false' : 'true');
    });
  }

  // Sidebar overlay
  var overlay = document.querySelector('.sidebar-overlay');
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  }
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Mobile menu toggle with focus management: save the opener on open,
  // move focus into the menu; restore focus to the opener on close.
  var lastOpener = null;

  window.toggleMobileMenu = function () {
    var menu = document.querySelector('.mobile-menu');
    var menuOverlay = document.querySelector('.mobile-menu-overlay');
    var isOpening = !menu.classList.contains('open');

    if (isOpening) {
      lastOpener = document.activeElement;
      menu.classList.add('open');
      if (menuOverlay) menuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () {
        var firstFocusable = menu.querySelector('button, a, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) firstFocusable.focus();
      });
    } else {
      menu.classList.remove('open');
      if (menuOverlay) menuOverlay.classList.remove('open');
      document.body.style.overflow = '';
      if (lastOpener && typeof lastOpener.focus === 'function') {
        lastOpener.focus();
      }
      lastOpener = null;
    }
  };

  // Escape closes the mobile menu when it is open.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var menu = document.querySelector('.mobile-menu');
    if (menu && menu.classList.contains('open')) window.toggleMobileMenu();
  });

  // Theme toggle
  window.toggleTheme = function () {
    var el = document.documentElement;
    var current = el.getAttribute('data-theme');
    var next = current === 'light' ? 'dark' : 'light';
    el.setAttribute('data-theme', next);
    try { localStorage.setItem('decibri-theme', next); } catch (e) {}
  };
})();
