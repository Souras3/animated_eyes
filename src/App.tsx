import { useEffect, useRef, useState } from 'react';
import gifshot from 'gifshot';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRecording, setIsRecording] = useState(false);

  const downloadGIF = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    setIsRecording(true);
    
    const eyeRadiusX = 30;
    const eyeRadiusY = 45;
    const pupilRadiusX = 15;
    const pupilRadiusY = 25;
    const spacing = 100;
    const speed = 1;
    const maxX = eyeRadiusX - pupilRadiusX;
    const minX = -(eyeRadiusX - pupilRadiusX);
    
    // Calculate total frames for one complete cycle
    const totalDistance = maxX - minX;
    const totalFrames = Math.ceil(totalDistance / speed);
    
    const images: string[] = [];
    let position = minX;
    
    // Create a temporary canvas for frame generation
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = 240;
    tempCanvas.height = 240;
    const ctx = tempCanvas.getContext('2d');
    
    if (!ctx) {
      setIsRecording(false);
      return;
    }
    
    // Generate all frames
    for (let i = 0; i < totalFrames; i++) {
      // Clear canvas
      ctx.clearRect(0, 0, 240, 240);
      
      const centerY = 120;
      const leftEyeX = 120 - spacing / 2;
      const rightEyeX = 120 + spacing / 2;

      // Draw left eye
      ctx.fillStyle = '#82e8b8';
      ctx.beginPath();
      ctx.ellipse(leftEyeX, centerY, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1a5c42';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pupil
      ctx.fillStyle = '#606afc';
      ctx.beginPath();
      ctx.ellipse(leftEyeX + position, centerY, pupilRadiusX, pupilRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw right eye
      ctx.fillStyle = '#82e8b8';
      ctx.beginPath();
      ctx.ellipse(rightEyeX, centerY, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1a5c42';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pupil
      ctx.fillStyle = '#606afc';
      ctx.beginPath();
      ctx.ellipse(rightEyeX + position, centerY, pupilRadiusX, pupilRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Capture frame as image
      images.push(tempCanvas.toDataURL('image/png'));
      
      position += speed;
    }
    
    // Create GIF from frames
    gifshot.createGIF({
      images,
      gifWidth: 240,
      gifHeight: 240,
      interval: 0.05, // 50ms per frame
      numFrames: totalFrames,
      sampleInterval: 1, // Sample every frame for higher quality
      numWorkers: 2,
    }, (obj: any) => {
      if (!obj.error) {
        const link = document.createElement('a');
        link.download = 'animated-eyes.gif';
        link.href = obj.image;
        link.click();
      }
      setIsRecording(false);
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let position = 0;
    const eyeRadiusX = 30;
    const eyeRadiusY = 45;
    const pupilRadiusX = 15;
    const pupilRadiusY = 25;
    const spacing = 100;
    const speed = 0.5;
    const maxX = eyeRadiusX - pupilRadiusX;
    const minX = -(eyeRadiusX - pupilRadiusX);

    const animate = () => {
      // Clear canvas with transparent background
      ctx.clearRect(0, 0, 240, 240);

      // Update pupil position (moving left to right)
      position += speed;
      if (position > maxX) {
        position = minX;
      }

      const centerY = 120;
      const leftEyeX = 120 - spacing / 2;
      const rightEyeX = 120 + spacing / 2;

      // Draw left eye
      ctx.fillStyle = '#82e8b8';
      ctx.beginPath();
      ctx.ellipse(leftEyeX, centerY, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1a5c42';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pupil (moving left to right)
      ctx.fillStyle = '#606afc';
      ctx.beginPath();
      ctx.ellipse(leftEyeX + position, centerY, pupilRadiusX, pupilRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw right eye
      ctx.fillStyle = '#82e8b8';
      ctx.beginPath();
      ctx.ellipse(rightEyeX, centerY, eyeRadiusX, eyeRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1a5c42';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pupil (moving left to right)
      ctx.fillStyle = '#606afc';
      ctx.beginPath();
      ctx.ellipse(rightEyeX + position, centerY, pupilRadiusX, pupilRadiusY, 0, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-4">
      <canvas
        ref={canvasRef}
        width={240}
        height={240}
        className="border-2 border-gray-300"
      />
      <button
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
        onClick={downloadGIF}
        disabled={isRecording}
      >
        {isRecording ? 'Generating GIF...' : 'Download GIF'}
      </button>
    </div>
  );
}