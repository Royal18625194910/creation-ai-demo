// app/demo/page.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import 'tui-image-editor/dist/tui-image-editor.css';

export default function ImageEditorDemo() {
  const editorRef = useRef<HTMLDivElement>(null);
  const editorInstance = useRef<any>(null);

  useEffect(() => {
    // 防止重复初始化
    if (editorInstance.current) {
      return;
    }

    // 动态导入 ImageEditor
    const ImageEditor = require('tui-image-editor');
    
    if (editorRef.current) {
      // 创建编辑器实例
      editorInstance.current = new ImageEditor(editorRef.current, {
        includeUI: {
          loadImage: {
            path: 'https://via.placeholder.com/600x400/ffcccc/000000?text=Click+to+Edit+Image',
            name: 'sample'
          },
          menu: ['crop', 'flip', 'rotate', 'draw', 'shape', 'text'],
          uiSize: {
            width: '100%',
            height: '700px'
          },
          menuBarPosition: 'bottom'
        },
        cssMaxWidth: 700,
        cssMaxHeight: 500,
        selectionStyle: {
          cornerSize: 20,
          rotatingPointOffset: 70
        }
      });

      // 清理函数
      return () => {
        if (editorInstance.current) {
          editorInstance.current.destroy();
          editorInstance.current = null;
        }
      };
    }
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Simple TUI Image Editor Demo</h1>
      <div ref={editorRef} />
    </div>
  );
}