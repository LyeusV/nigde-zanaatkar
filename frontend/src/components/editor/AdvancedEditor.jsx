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
      useSplitMode: true,
      safeMode: false,
      editHTMLDocumentMode: true,
      iframeSandbox: 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation',
      cleanHTML: {
        timeout: 100,
        fillEmptyParagraph: false,
        useIframeResizer: false, 
        denyTags: { },        
      },
      video: {
        youtube: {
          insert: true,
          width: '100%',
          height: '400'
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
        'outdent', 'indent',  '|',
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
      <style>{`
        .advanced-editor-container .jodit-toolbar__box {
          background-color: var(--card-bg, #fff) !important;
          border-bottom: 1px solid var(--border-color, #e5e7eb) !important;
        }
        .advanced-editor-container .jodit-container {
          border-color: var(--border-color, #e5e7eb) !important;
          border-radius: var(--radius) !important;
        }
        .advanced-editor-container .jodit-workplace {
          background-color: var(--bg-color, #fff) !important;
          color: var(--text-color, #1f2937) !important;
        }
        
        /* Fix for YouTube / Iframes rendering in Jodit */
        .advanced-editor-container iframe,
        .advanced-editor-container jodit-media,
        .advanced-editor-container .jodit_video_wrapper {
          display: block !important;
          width: 100% !important;
          min-height: 400px !important;
          background-color: #000;
          border: 1px solid var(--border-color, #e5e7eb) !important;
          border-radius: var(--radius-sm, 8px) !important;
          margin: 1rem 0;
          pointer-events: auto !important; /* Allow interactions */
        }
        
        .jodit-media_wrapper--video, .jodit_video_wrapper {
          position: relative;
          padding-bottom: 56.25%; /* 16:9 ratio */
          height: 0;
          overflow: hidden;
          max-width: 100%;
        }
        .jodit-media_wrapper--video iframe, .jodit_video_wrapper iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100% !important;
          height: 100% !important;
        }
      `}</style>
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
        onChange={() => {}} 
      />
    </div>
  );
};

export default AdvancedEditor;
