import { useEffect, useId, useImperativeHandle, type Ref } from 'react';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import {
  FormHelperText,
  IconButton,
  Typography,
} from '@mui/material';

import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import StrikethroughSIcon from '@mui/icons-material/StrikethroughS';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';

import { getPlainText } from '../../utils/html';
import styles from './RichTextEditor.module.css';

interface RichTextEditorProps {
  ref?: Ref<{ focus: () => void }>;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
}

export function RichTextEditor({
  ref,
  value,
  onChange,
  onBlur,
  error = false,
  helperText,
  disabled = false,
}: RichTextEditorProps) {
  const helperId = useId();
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    editable: !disabled,

    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-label': 'Purpose',
        'aria-multiline': 'true',
        'aria-required': 'true',
        'aria-invalid': String(error),
        'aria-describedby': helperId,
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.isEmpty ? '' : editor.getHTML());
    },

    onBlur: () => onBlur?.(),
  });

  useImperativeHandle(ref, () => ({
    focus() {
      editor?.commands.focus();
    },
  }), [editor]);

  const editorState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor?.isActive('bold') ?? false,
      isItalic: editor?.isActive('italic') ?? false,
      isStrike: editor?.isActive('strike') ?? false,
      isBulletList: editor?.isActive('bulletList') ?? false,
      isOrderedList: editor?.isActive('orderedList') ?? false,
    }),
  });

  useEffect(() => {
    if (!editor) return;

    const currentValue = editor.isEmpty ? '' : editor.getHTML();

    if (value !== currentValue) {
      editor.commands.setContent(value, {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  useEffect(() => {
    editor?.setEditable(!disabled, false);
  }, [editor, disabled]);

  if (!editor) return null;

  const characterCount = getPlainText(value).length;

  const toolbarItems = [
    {
      label: 'Bold',
      icon: FormatBoldIcon,
      active: editorState?.isBold,
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: 'Italic',
      icon: FormatItalicIcon,
      active: editorState?.isItalic,
      action: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: 'Strikethrough',
      icon: StrikethroughSIcon,
      active: editorState?.isStrike,
      action: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      label: 'Bullet list',
      icon: FormatListBulletedIcon,
      active: editorState?.isBulletList,
      action: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: 'Numbered list',
      icon: FormatListNumberedIcon,
      active: editorState?.isOrderedList,
      action: () => editor.chain().focus().toggleOrderedList().run(),
    },
  ];

  return (
    <div>
      <Typography variant="body2" className={styles.label}>
        Purpose *
      </Typography>

      <div
        className={`${styles.container} ${
          error ? styles.error : ''
        } ${disabled ? styles.disabled : ''}`}
      >
        <div className={styles.toolbar} role="group" aria-label="Text formatting">
          {toolbarItems.map(({ label, icon: Icon, active, action }) => (
            <IconButton
              key={label}
              type="button"
              size="small"
              aria-label={label}
              aria-pressed={!!active}
              title={label}
              color={active ? 'primary' : 'default'}
              className={active ? styles.active : undefined}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={action}
            >
              <Icon fontSize="small" />
            </IconButton>
          ))}
        </div>

        <EditorContent
          editor={editor}
          className={styles.editor}
        />
      </div>

      <div className={styles.helper}>
        <FormHelperText id={helperId} error={error}>
          {helperText ?? 'Minimum 50 characters'}
        </FormHelperText>

        <FormHelperText>
          {characterCount} characters
        </FormHelperText>
      </div>
    </div>
  );
}
