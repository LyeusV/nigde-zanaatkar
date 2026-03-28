import React, { useRef, useMemo } from 'react';
import JoditEditor from 'jodit-react';
import api from '../../api/axios';

const AdvancedEditor = ({ content, onUpdate, editable = true }) => {
  const editor = useRef(null);

  const config = useMemo(
    () => ({
      readonly: !editable,
      placeholder: 'İçeriğinizi buraya yazın...',
      height: 600,
      language: 'tr',
      enableDragAndDropFileToEditor: true,
      uploader: {
        url: api.defaults.baseURL + '/media/upload',
        format: 'json',
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        filesVariableName: 'file',
        isSuccess: function (resp) {
          return !!resp.url;
        },
        process: function (resp) {
          return {
            files: [resp.url],
            path: resp.url,
            baseurl: '',
            error: 0,
            msg: ''
          };
        },
        defaultHandlerSuccess: function (data) {
          if (data.files && data.files.length) {
            for (let i = 0; i < data.files.length; i += 1) {
              this.s.insertImage(data.files[i], null, 300);
            }
          }
        },
        defaultHandlerError: function () {
          alert('Resim yüklenemedi');
        }
      },
      imageDefaultWidth: 400,

      // Video and iframe specific settings (FINAL REFINED SOLUTION)
      iframe: false, // Use inline mode to avoid nested iframe sandbox issues
      toolbarSticky: false,
      useSplitMode: false,
      safeMode: false,
      editHTMLDocumentMode: false,
      iframeSandbox: null, // No sandbox for inline mode
      
      // Prevent Jodit from scrubbing the HTML - crucial for YouTube persistence
      cleanupHTML: false,
      cleanHTML: {
        fillEmptyParagraph: false,
        useIframeResizer: false, 
        denyTags: { },
        allowAttributes: {
          iframe: ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen', 'sandbox', 'style', 'title'],
          '*': ['style', 'class', 'id', 'data-*']
        }
      },
      video: {
        youtube: {
          insert: true,
          width: '100%',
          height: '450'
        }
      },
      
      events: {
        afterInit: (jodit) => {
          // Force fix for YouTube sandbox inside the editor
          const fixIframes = () => {
            if (!jodit.editor) return;
            const iframes = jodit.editor.querySelectorAll('iframe');
            iframes.forEach(iframe => {
              // Strip Jodit-imposed sandbox that blocks scripts
              if (iframe.hasAttribute('sandbox')) {
                iframe.removeAttribute('sandbox');
              }
              // Ensure permissions are set for playback
              if (!iframe.getAttribute('allow')) {
                iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
              }
            });
          };
          
          fixIframes();
          jodit.e.on('change afterInsertNode', fixIframes);
        }
      },

      buttons: [
        'source', '|',
        'bold',
        'strikethrough',
        'underline',
        'italic', '|',
        'ul',
        'ol', '|',
        'outdent', 'indent', '|',
        'font',
        'fontsize',
        'paragraph', '|',
        'image',
        'video',
        'table',
        'link', '|',
        'align', 'undo', 'redo', '|',
        'hr',
        'eraser',
        'copyformat', '|',
        'symbol',
        'fullsize',
        'print'
      ],
      defaultActionOnPaste: 'insert_as_html',
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      enter: 'P',
    }),
    [editable]
  );

  return (
    <div className="advanced-editor-container">
      <style>{`
        .advanced-editor-container .jodit-container {
          border-color: var(--border-color, #e5e7eb) !important;
          border-radius: var(--radius) !important;
        }
        .jodit-wysiwyg.prose {
          min-height: 500px;
          background: var(--bg-color);
          padding: 30px !important; /* Matches public preview */
          color: var(--text-color) !important;
        }
        /* Ensure video wrappers are visible in the editor */
        .jodit-wysiwyg iframe, .jodit-wysiwyg .jodit_video_wrapper {
          pointer-events: auto !important;
          display: block !important;
        }
      `}</style>
      <JoditEditor
        ref={editor}
        value={content || ''}
        config={config}
        className="prose card-body"
        tabIndex={1}
        onBlur={(newContent) => {
          if (onUpdate) {
            // STRIP SANDBOX: Before saving, ensure the HTML string doesn't contain the restrictive sandbox attribute
            // This is the definitive fix for "Blocked script execution" when reloading content
            const cleanedHtml = newContent.replace(/<iframe\b([^>]*)sandbox="[^"]*"([^>]*)>/gi, '<iframe$1$2>');
            onUpdate({ json: {}, html: cleanedHtml });
          }
        }}
        onChange={() => { }}
      />
    </div>
  );
};

export default AdvancedEditor;
