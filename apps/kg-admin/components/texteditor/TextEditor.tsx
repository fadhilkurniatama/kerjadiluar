import 'draft-js/dist/Draft.css';
import { Editor, EditorState } from 'draft-js';
import { useState } from 'react';
const TextEditor = () => {
  const [editorState, setEditorState] = useState(() =>
    EditorState.createEmpty()
  );
  return (
    <div className="border p-2">
      <Editor editorState={editorState} onChange={setEditorState} />
    </div>
  );
};

export default TextEditor;
