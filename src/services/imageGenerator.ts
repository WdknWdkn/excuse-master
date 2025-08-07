import type { ImageTemplate } from '../types/index';

export class ApologyImageGenerator {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor(canvasRef: React.RefObject<HTMLCanvasElement>) {
    if (!canvasRef.current) {
      throw new Error('Canvas reference is not available');
    }
    this.canvas = canvasRef.current;
    const context = this.canvas.getContext('2d');
    if (!context) {
      throw new Error('Canvas context is not available');
    }
    this.ctx = context;
    
    this.canvas.width = 400;
    this.canvas.height = 300;
  }

  generateImage(template: ImageTemplate): void {
    switch(template) {
      case 'dogeza':
        this.drawDogeza();
        break;
      case 'animal':
        this.drawCryingAnimal();
        break;
      case 'formal':
        this.drawFormalCard();
        break;
      case 'reflection':
        this.drawReflectionLetter();
        break;
    }
  }

  private drawDogeza(): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, '#f0f9ff');
    gradient.addColorStop(1, '#e0f2fe');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, 400, 300);

    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(150, 180, 100, 60);
    this.ctx.beginPath();
    this.ctx.arc(200, 150, 30, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#dc2626';
    this.ctx.font = 'bold 24px sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('申し訳ございません！', 200, 50);

    this.ctx.fillStyle = '#666666';
    this.ctx.font = '14px sans-serif';
    this.ctx.fillText('深くお詫び申し上げます', 200, 280);
  }

  private drawCryingAnimal(): void {
    this.ctx.fillStyle = '#fef3c7';
    this.ctx.fillRect(0, 0, 400, 300);

    this.ctx.fillStyle = '#92400e';
    this.ctx.beginPath();
    this.ctx.arc(200, 150, 60, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#ffffff';
    this.ctx.beginPath();
    this.ctx.arc(180, 140, 8, 0, Math.PI * 2);
    this.ctx.arc(220, 140, 8, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = '#92400e';
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    this.ctx.arc(200, 170, 15, 0, Math.PI);
    this.ctx.stroke();

    this.ctx.fillStyle = '#3b82f6';
    this.ctx.font = '12px sans-serif';
    for (let i = 0; i < 3; i++) {
      this.ctx.fillText('💧', 170 + i * 30, 160 + i * 5);
    }

    this.ctx.fillStyle = '#1f2937';
    this.ctx.font = 'bold 20px sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('ごめんなさい...', 200, 50);

    this.ctx.font = '14px sans-serif';
    this.ctx.fillText('反省しています', 200, 280);
  }

  private drawFormalCard(): void {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, 400, 300);

    this.ctx.strokeStyle = '#e5e7eb';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(20, 20, 360, 260);

    this.ctx.fillStyle = '#1f2937';
    this.ctx.font = 'bold 28px serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('お詫び', 200, 80);

    this.ctx.font = '16px sans-serif';
    const lines = [
      'この度は大変ご迷惑を',
      'おかけしましたこと、',
      '心よりお詫び申し上げます。'
    ];
    lines.forEach((line, index) => {
      this.ctx.fillText(line, 200, 140 + index * 30);
    });

    this.ctx.font = '14px sans-serif';
    this.ctx.fillStyle = '#6b7280';
    this.ctx.fillText('謹んで', 200, 250);
  }

  private drawReflectionLetter(): void {
    this.ctx.fillStyle = '#f9fafb';
    this.ctx.fillRect(0, 0, 400, 300);

    for (let i = 40; i < 300; i += 25) {
      this.ctx.strokeStyle = '#e5e7eb';
      this.ctx.beginPath();
      this.ctx.moveTo(30, i);
      this.ctx.lineTo(370, i);
      this.ctx.stroke();
    }

    this.ctx.fillStyle = '#1f2937';
    this.ctx.font = 'bold 20px sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('反省文', 200, 30);

    this.ctx.font = '14px sans-serif';
    this.ctx.textAlign = 'left';
    const reflectionText = [
      '私は深く反省しております。',
      '今回の件について、',
      '二度と繰り返さないよう',
      '心に誓います。'
    ];
    reflectionText.forEach((line, index) => {
      this.ctx.fillText(line, 40, 70 + index * 25);
    });

    this.ctx.textAlign = 'right';
    this.ctx.fillText('敬具', 350, 270);
  }

  downloadImage(): void {
    const link = document.createElement('a');
    link.download = `apology-${Date.now()}.png`;
    link.href = this.canvas.toDataURL();
    link.click();
  }
}