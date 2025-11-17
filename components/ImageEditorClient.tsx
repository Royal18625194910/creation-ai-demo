// components/ImageEditorClient.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
// @ts-ignore - TUI ImageEditor types are not available
import { creaitionImageEditorTheme } from '@/lib/imageEditorTheme';
import { editImageWithPrompt, retryWithExponentialBackoff } from '@/lib/client-hf-api';
import { toast } from 'sonner';
import { dataURLToFile } from '@/lib/utils';

interface ImageEditorClientProps {
  imageUrl?: string;
  onImageChange?: (dataURL: string) => void;
  onSave?: (dataURL: string) => void;
  className?: string;
  theme?: 'default' | 'dark' | 'light';
}

const ImageEditorClient: React.FC<ImageEditorClientProps> = ({
  imageUrl,
  onImageChange,
  onSave,
  className = '',
  theme = 'default'
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const editorInstance = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [showAIInput, setShowAIInput] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getTheme = () => {
    switch (theme) {
      case 'dark':
        return creaitionImageEditorTheme;
      case 'light':
        return creaitionImageEditorTheme;
      default:
        return creaitionImageEditorTheme;
    }
  };

  const currentTheme = getTheme();

  useEffect(() => {
    // 防止重复初始化，参考 demo 的方式
    if (editorInstance.current) {
      return;
    }

    if (!isClient || !editorRef.current) return;

    // 参考 demo 的导入方式
    const ImageEditor = require('tui-image-editor');
    
    // 创建编辑器实例（完全参考 demo 的配置）
    editorInstance.current = new ImageEditor(editorRef.current, {
      includeUI: {
        loadImage: {
          path: imageUrl || 'https://via.placeholder.com/600x400/ffcccc/000000?text=Click+to+Edit+Image',
          name: 'sample'
        },
        menu: ['crop', 'flip', 'rotate', 'draw', 'shape', 'text', 'filter'],
        uiSize: {
          width: '100%',
          height: '700px'
        },
        menuBarPosition: 'bottom',
        theme: currentTheme
      },
      cssMaxWidth: 700,
      cssMaxHeight: 500,
      selectionStyle: {
        cornerSize: 20,
        rotatingPointOffset: 70
      }
    });

    // 重写默认的下载行为
    if (editorInstance.current && editorInstance.current.ui && editorInstance.current.ui.actions) {
      editorInstance.current.ui.actions.download = () => {
        try {
          const dataURL = editorInstance.current.toDataURL();
          const link = document.createElement('a');
          link.download = `edited-image-${new Date().getTime()}.png`;
          link.href = dataURL;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (error) {
          console.error('Failed to download image:', error);
        }
      };
    }

    // 设置事件监听器
    editorInstance.current.on('imageResized', () => {
      if (onImageChange) {
        const dataURL = editorInstance.current.toDataURL();
        onImageChange(dataURL);
      }
    });

    // 清理函数
    return () => {
      if (editorInstance.current) {
        editorInstance.current.destroy();
        editorInstance.current = null;
      }
    };
  }, [isClient, imageUrl, onImageChange, currentTheme]);

  const handleSave = () => {
    console.log('Saving image...',editorInstance.current);
    if (editorInstance.current) {
      try {
        const dataURL = editorInstance.current.toDataURL();
        if (onSave) {
          onSave(dataURL);
        }
      } catch (error) {
        console.error('Failed to save image:', error);
      }
    }
  };

  // AI 替换图片功能
  const handleAIRplace = async () => {
    if (!aiPrompt.trim()) {
      toast.error('请输入提示词');
      return;
    }

    if (!editorInstance.current) {
      toast.error('编辑器未就绪');
      return;
    }

    setIsAIProcessing(true);
    
    try {
      // 获取当前图像的 base64 数据
      const editorIns: any = editorInstance.current;
      const imageDataURL = editorInstance.current.toDataURL();
      const base64 = imageDataURL.split(',')[1]; // 移除 data:image/png;base64, 前缀
      
      // 调用 AI API
      const result = await retryWithExponentialBackoff(() => 
        editImageWithPrompt({
          imageBase64: base64,
          prompt: aiPrompt.trim()
        })
      );
      
      console.log('AI结果:', result,editorInstance);
      
      // 检查返回的数据结构
      if ( result && result?.data && result?.data[0] && result.data[0].b64_json) {
        const newImageData = `data:image/png;base64,${result.data[0].b64_json}`;
        console.log('editorInstance.current',newImageData ,editorInstance.current);

        // 直接加载新图像到编辑器
      try {
        // await editorInstance.current.clearObjects();
        await editorInstance.current.loadImageFromFile(dataURLToFile(newImageData,'ai-generated.png'))
        
        
        // 通知图像变化
        if (onImageChange) {
          onImageChange(newImageData);
        }
        
        setShowAIInput(false);
        setAiPrompt('');
        toast.success('AI 图片替换成功！');
      } catch (error) {
        console.error('加载AI生成的图像失败:', error);
        toast.error('加载AI生成的图像失败');
      }
      } else {
        console.error('API返回数据格式异常:', result);
        toast.error('AI 生成失败：返回数据格式异常');
      }
    } catch (error) {
      console.error('AI 替换失败:', error);
      const errorMessage = error instanceof Error ? error.message : '未知错误';
      toast.error(`AI 替换失败: ${errorMessage}`);
    } finally {
      setIsAIProcessing(false);
    }
  };

  // 回车键触发 AI 替换
  const handleAIInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isAIProcessing) {
      handleAIRplace();
    }
  };

  // Don't render editor on server side
  if (!isClient) {
    return (
      <div className={`relative bg-gray-50 ${className}`}>
        <div className="relative mt-4">
          <div className="rounded-lg border border-gray-200 bg-gray-50 h-96 flex items-center justify-center">
            <div className="text-gray-600">
              Loading editor...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative bg-gray-50 ${className}`}>
      {/* 控制按钮区域 */}
      <div className="mb-4 p-4 bg-white border border-gray-200 rounded-lg">
        <div className="flex gap-2 items-center">
          <Button onClick={handleSave} size="sm" className="h-btn rounded-btn">
            Save Image
          </Button>
          
          <Button 
            onClick={() => setShowAIInput(!showAIInput)}
            variant="outline"
            size="sm"
            disabled={isAIProcessing}
            className="h-btn rounded-btn"
          >
            {showAIInput ? 'Cancel AI' : 'AI Replace'}
          </Button>
        </div>

        {/* AI 输入框 */}
        {showAIInput && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyPress={handleAIInputKeyPress}
                placeholder="输入提示词，例如：把天空换成日落，更换背景为海边..."
                className="flex-1 px-3 py-2 border border-gray-300 h-input rounded-input text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isAIProcessing}
              />
              <Button 
                onClick={handleAIRplace}
                size="sm"
                disabled={isAIProcessing || !aiPrompt.trim()}
                className="h-btn rounded-btn"
              >
                {isAIProcessing ? 'Processing...' : 'Generate'}
              </Button>
            </div>
            
            {/* 进度提示 */}
            {isAIProcessing && (
              <div className="mt-2 text-sm text-blue-600">
                🤖 AI 正在根据您的提示词生成新图片，请稍候...
              </div>
            )}
          </div>
        )}
      </div>
      
      <div ref={editorRef} className="w-full" />
    </div>
  );
};

export { ImageEditorClient };