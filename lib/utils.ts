import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


/**
 * 将 base64 字符串转换为 File 对象
 * @param base64 base64 字符串（不包含 data:image 前缀）
 * @param filename 文件名
 * @param mimeType 文件 MIME 类型，默认为 image/png
 * @returns File 对象
 */
export function base64ToFile(base64: string, filename: string, mimeType: string = 'image/png'): File {
  // 将 base64 转换为二进制字符串
  const byteString = atob(base64);
  
  // 创建字节数组
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  
  // 将二进制字符串转换为字节数组
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  
  // 创建并返回 File 对象
  return new File([ab], filename, { type: mimeType });
}

/**
 * 将 base64 字符串转换为 Blob 对象
 * @param base64 base64 字符串（不包含 data:image 前缀）
 * @param mimeType 文件 MIME 类型，默认为 image/png
 * @returns Blob 对象
 */
export function base64ToBlob(base64: string, mimeType: string = 'image/png'): Blob {
  // 将 base64 转换为二进制字符串
  const byteString = atob(base64);
  
  // 创建字节数组
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  
  // 将二进制字符串转换为字节数组
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  
  // 创建并返回 Blob 对象
  return new Blob([ab], { type: mimeType });
}

/**
 * 将 base64 字符串（包含 data:image 前缀）转换为 File 对象
 * @param dataURL 包含 data:image 前缀的 base64 字符串
 * @param filename 文件名
 * @returns File 对象
 */
export function dataURLToFile(dataURL: string, filename: string): File {
  // 分离 MIME 类型和 base64 数据
  const parts = dataURL.split(';base64,');
  const mimeType = parts[0].split(':')[1];
  const base64 = parts[1];
  
  // 转换为二进制字符串
  const byteString = atob(base64);
  
  // 创建字节数组
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  
  // 填充字节数组
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  
  // 创建并返回 File 对象
  return new File([ab], filename, { type: mimeType });
}