/**
 * 简笔画处理工具类
 * 使用 Canvas API 实现边缘检测和阈值处理
 */

export interface SketchOptions {
  threshold: number; // 阈值 (0-255)
  edgeStrength: number; // 边缘强度
  invert: boolean; // 是否反转颜色 (默认白底黑线)
}

export const processToSketch = (
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  options: SketchOptions = { threshold: 128, edgeStrength: 1, invert: false }
) => {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  // 1. 性能优化：限制处理的最大尺寸
  const MAX_SIZE = 800;
  let width = image.width;
  let height = image.height;

  if (width > MAX_SIZE || height > MAX_SIZE) {
    if (width > height) {
      height = (height / width) * MAX_SIZE;
      width = MAX_SIZE;
    } else {
      width = (width / height) * MAX_SIZE;
      height = MAX_SIZE;
    }
  }

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(image, 0, 0, width, height);

  // 2. 获取像素数据
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // 3. 灰度化处理
  const grayscale = new Uint8ClampedArray(width * height);
  for (let i = 0; i < data.length; i += 4) {
    grayscale[i >> 2] = (data[i] * 77 + data[i + 1] * 150 + data[i + 2] * 29) >> 8;
  }

  // 4. Sobel 边缘检测
  const output = ctx.createImageData(width, height);
  const outputData = output.data;

  for (let y = 1; y < height - 1; y++) {
    const rowOffset = y * width;
    const prevRowOffset = (y - 1) * width;
    const nextRowOffset = (y + 1) * width;

    for (let x = 1; x < width - 1; x++) {
      const idx = rowOffset + x;

      // Sobel 算子优化计算
      const gx =
        -grayscale[prevRowOffset + x - 1] + grayscale[prevRowOffset + x + 1] -
        (grayscale[rowOffset + x - 1] << 1) + (grayscale[rowOffset + x + 1] << 1) -
        grayscale[nextRowOffset + x - 1] + grayscale[nextRowOffset + x + 1];

      const gy =
        -grayscale[prevRowOffset + x - 1] - (grayscale[prevRowOffset + x] << 1) - grayscale[prevRowOffset + x + 1] +
        grayscale[nextRowOffset + x - 1] + (grayscale[nextRowOffset + x] << 1) + grayscale[nextRowOffset + x + 1];

      const magnitude = Math.sqrt(gx * gx + gy * gy) * options.edgeStrength;
      
      let color = magnitude > options.threshold ? 0 : 255;
      if (options.invert) color = 255 - color;

      const outIdx = idx << 2;
      outputData[outIdx] = color;
      outputData[outIdx + 1] = color;
      outputData[outIdx + 2] = color;
      outputData[outIdx + 3] = 255;
    }
  }

  ctx.putImageData(output, 0, 0);
};
