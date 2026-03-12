import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Youtube from '@tiptap/extension-youtube';
import { useCallback } from 'react';
import api from '../../api/axios';

function TipTapEditor({ content, onUpdate, editable = true }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }),
      Image.configure({ inline: false, allowBase64: true }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      TextStyle,
      Color,
      Youtube.configure({ width: 640, height: 360 }),
    ],
    content: content || '',
    editable,
    onUpdate: ({ editor }) => {
      if (onUpdate) {
        onUpdate({
          json: editor.getJSON(),
          html: editor.getHTML(),
        });
      }
    },
  });

  const addImage = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);

      try {
        const { data } = await api.post('/media/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        editor.chain().focus().setImage({ src: data.url }).run();
      } catch (err) {
        console.error('Image upload failed:', err);
        alert('Resim yüklenemedi');
      }
    };
    input.click();
  }, [editor]);

  const addYouTube = useCallback(() => {
    const url = prompt('YouTube video URL\'si girin:');
    if (url) {
      editor.commands.setYoutubeVideo({ src: url });
    }
  }, [editor]);

  const setLink = useCallback(() => {
    const url = prompt('Link URL\'si girin:');
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="tiptap-editor">
      {editable && (
        <div className="tiptap-toolbar">
          {/* Text formatting */}
          <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'is-active' : ''}>
            <b>B</b>
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'is-active' : ''}>
            <i>I</i>
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={editor.isActive('underline') ? 'is-active' : ''}>
            <u>U</u>
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={editor.isActive('strike') ? 'is-active' : ''}>
            <s>S</s>
          </button>

          <span style={{ width: '1px', height: '20px', background: '#d1d5db', margin: '0 0.25rem' }} />

          {/* Headings */}
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}>
            H1
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}>
            H2
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}>
            H3
          </button>

          <span style={{ width: '1px', height: '20px', background: '#d1d5db', margin: '0 0.25rem' }} />

          {/* Lists */}
          <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={editor.isActive('bulletList') ? 'is-active' : ''}>
            • Liste
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={editor.isActive('orderedList') ? 'is-active' : ''}>
            1. Liste
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={editor.isActive('blockquote') ? 'is-active' : ''}>
            ❝ Alıntı
          </button>

          <span style={{ width: '1px', height: '20px', background: '#d1d5db', margin: '0 0.25rem' }} />

          {/* Alignment */}
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} className={editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}>
            ⬅
          </button>
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} className={editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}>
            ⬌
          </button>
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} className={editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}>
            ➡
          </button>

          <span style={{ width: '1px', height: '20px', background: '#d1d5db', margin: '0 0.25rem' }} />

          {/* Media */}
          <button type="button" onClick={setLink}>🔗 Link</button>
          <button type="button" onClick={addImage}>🖼 Resim</button>
          <button type="button" onClick={addYouTube}>▶ YouTube</button>

          <span style={{ width: '1px', height: '20px', background: '#d1d5db', margin: '0 0.25rem' }} />

          {/* Undo / Redo */}
          <button type="button" onClick={() => editor.chain().focus().undo().run()}>
            ↩ Geri
          </button>
          <button type="button" onClick={() => editor.chain().focus().redo().run()}>
            ↪ İleri
          </button>
        </div>
      )}

      <div className="tiptap-content">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

export default TipTapEditor;
