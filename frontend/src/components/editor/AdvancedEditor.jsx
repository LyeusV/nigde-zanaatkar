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

      // Video and iframe specific settings
      iframe: true,
      toolbarSticky: false,
      useSplitMode: false,
      safeMode: false,
      editHTMLDocumentMode: false,
      // Very permissive sandbox for the editor's iframe itself
      iframeSandbox: 'allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-top-navigation-by-user-activation',
      // Style to match the public site exactly
      iframeStyle: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700&display=swap');
        * { margin:0; padding:0; box-sizing: border-box; }
        body {
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 16px;
          line-height: 1.7;
          color: #111827;
          background-color: #fff;
          padding: 30px;
          -webkit-font-smoothing: antialiased;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          color: #111827;
          margin-top: 2rem;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        h1 { font-size: 2.25rem; }
        h2 { font-size: 1.875rem; }
        h3 { font-size: 1.5rem; }
        p { margin-bottom: 1.5rem; }
        ul, ol {
          margin-bottom: 1.5rem;
          padding-left: 2rem;
          display: block !important;
        }
        ul { list-style-type: disc !important; }
        ol { list-style-type: decimal !important; }
        li {
          margin-bottom: 0.5rem;
          display: list-item !important;
        }
        iframe {
          border-radius: 12px;
          border: 0;
          max-width: 100%;
          margin: 1.5rem auto;
          display: block;
          background: #000;
        }
        /* Jodit internal video wrappers */
        .jodit-media_wrapper--video, .jodit_video_wrapper {
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          overflow: hidden;
          max-width: 100%;
          margin: 1.5rem 0;
          background: #000;
          border-radius: 12px;
        }
        .jodit-media_wrapper--video iframe, .jodit_video_wrapper iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100% !important;
          height: 100% !important;
        }
      `,
      cleanHTML: {
        timeout: 100,
        fillEmptyParagraph: false,
        useIframeResizer: false, 
        denyTags: { },
        // Crucial for keeping original video tags safe
        allowAttributes: {
          iframe: ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen', 'sandbox', 'style'],
          '*': ['style', 'class', 'id', 'data-jodit-id']
        }
      },
      video: {
        youtube: {
          insert: true,
          width: '100%',
          height: '450'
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
        'brush',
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
      <JoditEditor
        ref={editor}
        value={content || ''}
        config={config}
        tabIndex={1}
        onBlur={(newContent) => {
          if (onUpdate) {
            onUpdate({ json: {}, html: newContent });
          }
        }}
        onChange={() => { }}
      />
    </div>
  );
};

export default AdvancedEditor;
