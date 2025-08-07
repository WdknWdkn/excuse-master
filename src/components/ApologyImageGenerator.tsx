import React, { useRef, useEffect } from 'react';
import { Download } from 'lucide-react';
import type { ImageTemplate } from '../types/index';

interface ApologyImageGeneratorProps {
  template: ImageTemplate;
  text: string;
}

export const ApologyImageGenerator: React.FC<ApologyImageGeneratorProps> = ({ template, text }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    drawImage();
  }, [template, text]);

  const drawImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 300;

    switch (template) {
      case 'dogeza':
        drawDogeza(ctx);
        break;
      case 'animal':
        drawCryingAnimal(ctx);
        break;
      case 'formal':
        drawFormalCard(ctx);
        break;
      case 'reflection':
        drawReflectionLetter(ctx);
        break;
    }
  };

  const drawDogeza = (ctx: CanvasRenderingContext2D) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, '#f0f9ff');
    gradient.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 300);

    ctx.fillStyle = '#000000';
    ctx.fillRect(150, 180, 100, 60);
    ctx.beginPath();
    ctx.arc(200, 150, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('申し訳ございません！', 200, 50);

    ctx.fillStyle = '#666666';
    ctx.font = '14px sans-serif';
    ctx.fillText('深くお詫び申し上げます', 200, 280);
  };

  const drawCryingAnimal = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, 400, 300);

    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.arc(200, 150, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(180, 140, 8, 0, Math.PI * 2);
    ctx.arc(220, 140, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(200, 170, 15, 0, Math.PI);
    ctx.stroke();

    ctx.fillStyle = '#3b82f6';
    ctx.font = '12px sans-serif';
    for (let i = 0; i < 3; i++) {
      ctx.fillText('💧', 170 + i * 30, 160 + i * 5);
    }

    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ごめんなさい...', 200, 50);

    ctx.font = '14px sans-serif';
    ctx.fillText('反省しています', 200, 280);
  };

  const drawFormalCard = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 400, 300);

    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 360, 260);

    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 28px serif';
    ctx.textAlign = 'center';
    ctx.fillText('お詫び', 200, 80);

    ctx.font = '16px sans-serif';
    const lines = [
      'この度は大変ご迷惑を',
      'おかけしましたこと、',
      '心よりお詫び申し上げます。'
    ];
    lines.forEach((line, index) => {
      ctx.fillText(line, 200, 140 + index * 30);
    });

    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('謹んで', 200, 250);
  };

  const drawReflectionLetter = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#f9fafb';
    ctx.fillRect(0, 0, 400, 300);

    for (let i = 40; i < 300; i += 25) {
      ctx.strokeStyle = '#e5e7eb';
      ctx.beginPath();
      ctx.moveTo(30, i);
      ctx.lineTo(370, i);
      ctx.stroke();
    }

    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('反省文', 200, 30);

    ctx.font = '14px sans-serif';
    ctx.textAlign = 'left';
    const reflectionText = [
      '私は深く反省しております。',
      '今回の件について、',
      '二度と繰り返さないよう',
      '心に誓います。'
    ];
    reflectionText.forEach((line, index) => {
      ctx.fillText(line, 40, 70 + index * 25);
    });

    ctx.textAlign = 'right';
    ctx.fillText('敬具', 350, 270);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `apology-${template}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const templates: { [key in ImageTemplate]: string } = {
    dogeza: '土下座',
    animal: '泣いている動物',
    formal: 'フォーマル謝罪',
    reflection: '反省文風'
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">謝罪画像</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">テンプレート: {templates[template]}</span>
          <button
            onClick={downloadImage}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>ダウンロード</span>
          </button>
        </div>
      </div>
      
      <div className="bg-gray-100 rounded-lg p-4 flex justify-center">
        <canvas
          ref={canvasRef}
          className="border border-gray-300 rounded shadow-sm"
          width={400}
          height={300}
        />
      </div>

      <div className="flex justify-center space-x-2">
        {(Object.keys(templates) as ImageTemplate[]).map((t) => (
          <button
            key={t}
            onClick={() => {
              const canvas = canvasRef.current;
              if (!canvas) return;
              const ctx = canvas.getContext('2d');
              if (!ctx) return;
              
              switch (t) {
                case 'dogeza':
                  drawDogeza(ctx);
                  break;
                case 'animal':
                  drawCryingAnimal(ctx);
                  break;
                case 'formal':
                  drawFormalCard(ctx);
                  break;
                case 'reflection':
                  drawReflectionLetter(ctx);
                  break;
              }
            }}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              template === t
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {templates[t]}
          </button>
        ))}
      </div>
    </div>
  );
};