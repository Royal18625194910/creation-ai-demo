// lib/client-hf-api.ts
// 客户端调用 HuggingFace/Gitee AI 图像编辑 API
interface EditImageParams {
  imageBase64: string | string[]; // 单个或多个图像的 base64 字符串（不包含 data:image 前缀）
  prompt: string;                 // 编辑提示
  task_types?: string[];          // 任务类型
  model?: string;                 // 模型名称
  size?: string;                  // 图片尺寸
  width?: number;                 // 图片宽度
  height?: number;                // 图片高度
  num_inference_steps?: number;   // 推理步数
  cfg_scale?: number;             // 提示词相关性
  [key: string]: any;             // 支持其他参数
}

interface ImageData {
  url?: string;                   // 图片URL（如果有）
  b64_json?: string;              // base64编码图片（如果没有URL）
}

interface EditImageResponse {
  data: ImageData[];              // 返回的图像数据数组
  [key: string]: any;             // 其他可能的响应字段
}

// 默认参数值
const DEFAULT_PARAMS = {
  task_types: ["id"],
  model: "Qwen-Image-Edit",
  size: "1024x1024",
  num_inference_steps: 20,
  cfg_scale: 7
} as const;

// 进度回调类型定义
type ProgressCallback = (progress: number) => void;

// 错误类型定义
class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RateLimitError';
  }
}

class AIServiceError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'AIServiceError';
  }
}

// 全局状态管理
let isProcessing = false;
let progressCallback: ProgressCallback | null = null;

/**
 * 从 base64 图像数据中获取图像的宽度和高度
 * @param base64Image base64 图像数据
 * @returns Promise<{width: number, height: number}>
 */
function getImageDimensions(base64Image: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        width: img.width,
        height: img.height
      });
    };
    img.onerror = reject;
    img.src = `data:image/png;base64,${base64Image}`;
  });
}

/**
 * 设置进度回调函数
 * @param callback 进度回调函数
 */
export function setProgressCallback(callback: ProgressCallback): void {
  progressCallback = callback;
}

/**
 * 客户端调用 Gitee AI 图像编辑 API
 * @param params 图像编辑参数
 * @returns 编辑后的图像数据
 */
export async function editImageWithPrompt(params: EditImageParams): Promise<EditImageResponse> {
  if (isProcessing) {
    throw new Error('已有请求正在处理中');
  }

  isProcessing = true;
  
  // 合并默认参数
  const finalParams = {
    ...DEFAULT_PARAMS,
    ...params
  };

  const { imageBase64, prompt, task_types, model, size, width, height, num_inference_steps, cfg_scale, ...otherParams } = finalParams;

  const API_URL = "https://ai.gitee.com/v1/images/edits";
  const API_TOKEN = process.env.NEXT_PUBLIC_AI_TOKEN;
  const headers = {
    "Authorization": `Bearer ${API_TOKEN}`
  };

  try {
    // 触发开始进度
    if (progressCallback) {
      progressCallback(10);
    }

    // 构建 FormData
    const formData = new FormData();
    
    // 处理图像数据 - 支持单个或多个图像
    const images = Array.isArray(imageBase64) ? imageBase64 : [imageBase64];
    
    // 如果没有提供 width 和 height，则从第一张图片中获取
    let imageWidth = width;
    let imageHeight = height;
    
    if (!imageWidth || !imageHeight) {
      try {
        const dimensions = await getImageDimensions(images[0]);
        imageWidth = imageWidth || dimensions.width;
        imageHeight = imageHeight || dimensions.height;
      } catch (error) {
        console.warn('无法获取图像尺寸，将使用默认值');
        imageWidth = imageWidth || 1024;
        imageHeight = imageHeight || 1024;
      }
    }
    
    images.forEach((base64, index) => {
      // 将 base64 转换为二进制数据
      const binaryData = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
      const blob = new Blob([binaryData], { type: "application/octet-stream" });
      formData.append("image", blob, `image-${index}.png`);
    });

    // 添加提示文本
    formData.append("prompt", prompt);

    // 添加标准参数
    if (task_types) {
      task_types.forEach(task => formData.append("task_types", task));
    }
    if (model) formData.append("model", model);
    if (size) formData.append("size", size);
    // 添加图像尺寸参数
    if (imageWidth) formData.append("width", imageWidth.toString());
    if (imageHeight) formData.append("height", imageHeight.toString());
    if (num_inference_steps) formData.append("num_inference_steps", num_inference_steps.toString());
    if (cfg_scale) formData.append("cfg_scale", cfg_scale.toString());

    // 添加其他参数
    Object.entries(otherParams).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(item => {
          formData.append(key, typeof item === "object" ? JSON.stringify(item) : String(item));
        });
      } else {
        formData.append(key, typeof value === "object" ? JSON.stringify(value) : String(value));
      }
    });

    // 更新进度
    if (progressCallback) {
      progressCallback(30);
    }

    // 发起请求
    const response = await fetch(API_URL, {
      method: "POST",
      headers,
      body: formData
    });

    // 更新进度
    if (progressCallback) {
      progressCallback(70);
    }

    if (!response.ok) {
      const errorText = await response.text();
      
      // 处理速率限制
      if (response.status === 429) {
        throw new RateLimitError('API 调用频率超过限制');
      }
      
      let errorMessage = `API 请求失败: ${errorText || '未知错误'}`;
      switch (response.status) {
        case 401:
          errorMessage = 'API密钥无效或缺失';
          break;
        case 403:
          errorMessage = '没有权限访问此资源';
          break;
        case 500:
          errorMessage = '服务器内部错误';
          break;
      }
      
      throw new AIServiceError(errorMessage, response.status);
    }

    const result: EditImageResponse = await response.json();
    
    // 完成进度
    if (progressCallback) {
      progressCallback(100);
    }
    
    return result;
  } catch (error: any) {
    // 如果已经是我们的自定义错误类型，则直接抛出
    if (error instanceof AIServiceError || error instanceof RateLimitError) {
      throw error;
    }
    
    // 处理网络错误等其他异常
    let errorMessage = `请求失败: ${error.message || '未知错误'}`;
    throw new AIServiceError(errorMessage);
  } finally {
    isProcessing = false;
  }
}

/**
 * 带有指数退避的重试机制
 * @param fn 要执行的函数
 * @param maxRetries 最大重试次数
 * @param baseDelay 基础延迟时间（毫秒）
 * @returns 函数执行结果
 */
export async function retryWithExponentialBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: any;
  
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      
      // 如果是速率限制错误且不是最后一次尝试，则等待后重试
      if (error instanceof RateLimitError && i < maxRetries) {
        const delay = baseDelay * Math.pow(2, i); // 指数退避
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      // 其他错误立即抛出
      throw error;
    }
  }
  
  throw lastError;
}