import FroalaEditor from 'react-froala-wysiwyg';
import 'froala-editor/js/froala_editor.pkgd.min.js';
import 'froala-editor/css/froala_editor.pkgd.min.css';
import { useState } from 'react';

export const TextEditor = () => {
  return (
    <>
      <div className="flex w-full">
        <FroalaEditor
          config={{ placeholderText: 'Masukkan isi artikel' }}
          tag="textarea"
        />
      </div>
    </>
  );
};
