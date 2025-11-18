'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, Trophy, RotateCw, Play } from 'lucide-react';

const LuckySpinWheel = () => {
  const participants = [
    "Nguyễn Văn A", "Trần Thị B", "Lê Văn C", "Phạm Thị D", "Hoàng Văn E",
    "Vũ Thị F", "Đặng Văn G", "Bùi Thị H", "Dương Văn I", "Đỗ Thị J",
    "Ngô Văn K", "Lý Thị L", "Mai Văn M", "Phan Thị N", "Võ Văn O",
    "Trương Thị P", "Hồ Văn Q", "Đinh Thị R", "Tô Văn S", "Lâm Thị T",
    "Chu Văn U", "Nghiêm Thị V", "Hà Văn W", "Tạ Thị X", "Cao Văn Y",
    "La Thị Z", "Khương Văn AA", "Mạc Thị BB", "Ông Văn CC", "Quách Thị DD",
    "Đoàn Văn EE", "Thái Thị FF", "Tăng Văn GG", "Lục Thị HH", "Kiều Văn II",
    "Uông Thị JJ", "Từ Văn KK", "Bạch Thị LL", "Bành Văn MM", "Quang Thị NN",
    "Vương Văn OO", "Tôn Thị PP"
  ];

  // 🎯 FIX KẾT QUẢ - Danh sách người thắng theo thứ tự
  // Để trống [] = random hoàn toàn
  // Điền tên = fix người thắng theo thứ tự
  const fixedWinners = [
    "Nguyễn Văn A",  // Giải 1
    "Tôn Thị PP",    // Giải 2
    "Lê Văn C",      // Giải 3
    "Phạm Thị D",    // Giải 4
    "Hoàng Văn E",   // Giải 5
    "Vũ Thị F",      // Giải 6
    "Đặng Văn G",    // Giải 7
    "Bùi Thị H",     // Giải 8
    "Dương Văn I",   // Giải 9
    "Đỗ Thị J",      // Giải 10
  ];

  const [usedIndexes, setUsedIndexes] = useState([]); // Lưu index người đã trúng
  const [winners, setWinners] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentWinner, setCurrentWinner] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const canvasRef = useRef(null);
  const maxWinners = 10;

  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788'
  ];

  // Vẽ vòng quay - VẼ TẤT CẢ 42 người
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = 250;
    const centerY = 250;
    const radius = 230;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const anglePerSegment = (2 * Math.PI) / participants.length;

    participants.forEach((participant, index) => {
      // Bắt đầu từ góc 0 (3h) và vẽ ngược chiều kim đồng hồ
      // Index 0 sẽ ở vị trí con trỏ (bên phải)
      const startAngle = rotation - (index * anglePerSegment);
      const endAngle = startAngle - anglePerSegment;

      ctx.beginPath();
      ctx.fillStyle = colors[index % colors.length];
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle, true); // true = ngược chiều kim đồng hồ
      ctx.lineTo(centerX, centerY);
      ctx.fill();

      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle - anglePerSegment / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'white';
      ctx.font = 'bold 11px Arial';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 3;
      ctx.fillText(participant, radius - 20, 4);
      ctx.restore();
    });
  }, [rotation]);

  // Confetti
  const [confettiPieces] = useState(() => 
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }))
  );

  const selectWinner = useCallback((winnerIndex) => {
    const winner = participants[winnerIndex];
    
    setCurrentWinner(winner);
    setWinners(prev => [...prev, winner]);
    setUsedIndexes(prev => [...prev, winnerIndex]);
    setShowConfetti(true);

    setTimeout(() => {
      setIsSpinning(false);
      setShowConfetti(false);
      // Reset rotation về 0 để lần quay tiếp theo tính đúng
      setRotation(0);
    }, 3000);
  }, [participants]);

  const spin = useCallback(() => {
    if (isSpinning || winners.length >= maxWinners) return;

    setIsSpinning(true);
    setCurrentWinner(null);

    const spinDuration = 4000;
    const baseRotations = 10; // Số vòng quay
    const startRotation = 0; // Luôn bắt đầu từ 0
    let startTime = null;

    // 🎯 Xác định người thắng
    let targetWinnerIndex;
    const currentRound = winners.length;
    
    if (fixedWinners[currentRound]) {
      // Có fix kết quả → tìm index của người đó
      targetWinnerIndex = participants.findIndex(p => p === fixedWinners[currentRound]);
      if (targetWinnerIndex === -1 || usedIndexes.includes(targetWinnerIndex)) {
        // Không tìm thấy hoặc đã trúng → random
        const availableIndexes = participants
          .map((_, i) => i)
          .filter(i => !usedIndexes.includes(i));
        targetWinnerIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
      }
    } else {
      // Random người chưa trúng
      const availableIndexes = participants
        .map((_, i) => i)
        .filter(i => !usedIndexes.includes(i));
      targetWinnerIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    }

    // Tính góc để dừng đúng người
    const anglePerSegment = (2 * Math.PI) / participants.length;
    const targetAngle = targetWinnerIndex * anglePerSegment;
    const extraRotation = baseRotations * (2 * Math.PI);
    // Thêm nửa góc segment để con trỏ trỏ vào GIỮA ô thay vì mép
    const centerOffset = anglePerSegment / 2;
    const finalRotation = extraRotation + targetAngle + centerOffset;

    const animate = (currentTime) => {
      if (startTime === null) {
        startTime = currentTime;
      }
      
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / spinDuration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      const newRotation = finalRotation * easeOut;
      setRotation(newRotation);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        selectWinner(targetWinnerIndex);
      }
    };

    requestAnimationFrame(animate);
  }, [isSpinning, winners.length, selectWinner, fixedWinners, usedIndexes, participants]);

  const reset = useCallback(() => {
    if (window.confirm('Bạn có chắc muốn làm lại từ đầu?')) {
      setUsedIndexes([]);
      setWinners([]);
      setRotation(0);
      setCurrentWinner(null);
      setIsSpinning(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4 md:p-8">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {confettiPieces.map(piece => (
            <div
              key={piece.id}
              className="absolute w-2 h-2 animate-confetti"
              style={{
                left: `${piece.left}%`,
                top: '-10px',
                backgroundColor: piece.color,
                animationDelay: `${piece.delay}s`
              }}
            />
          ))}
        </div>
      )}
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Sparkles className="w-8 h-8 md:w-12 md:h-12" />
            Lucky Spin - Quay Thưởng
            <Sparkles className="w-8 h-8 md:w-12 md:h-12" />
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-2xl">
            <p className="text-gray-600 text-xs md:text-sm mb-2">Tổng số người</p>
            <p className="text-2xl md:text-4xl font-bold text-purple-600">42</p>
          </div>
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-2xl">
            <p className="text-gray-600 text-xs md:text-sm mb-2">Số giải thưởng</p>
            <p className="text-2xl md:text-4xl font-bold text-pink-600">10</p>
          </div>
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-2xl">
            <p className="text-gray-600 text-xs md:text-sm mb-2">Đã quay</p>
            <p className="text-2xl md:text-4xl font-bold text-green-600">{winners.length}</p>
          </div>
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-2xl">
            <p className="text-gray-600 text-xs md:text-sm mb-2">Còn lại</p>
            <p className="text-2xl md:text-4xl font-bold text-orange-600">{maxWinners - winners.length}</p>
          </div>
        </div>

        {currentWinner && (
          <div className="text-center mb-8 animate-bounce">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-6 md:p-8 shadow-2xl inline-block">
              <Trophy className="w-12 h-12 md:w-16 md:h-16 text-yellow-500 mx-auto mb-4" />
              <p className="text-xl md:text-2xl font-bold text-gray-800">Chúc mừng</p>
              <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mt-2">
                {currentWinner}!
              </p>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 md:p-8 shadow-2xl">
            <div className="relative mx-auto" style={{ maxWidth: '500px' }}>
              {/* Con trỏ bên phải giữa - trỏ vào trong */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-8 z-10">
                <div className="w-0 h-0 border-t-[20px] border-b-[20px] border-r-[40px] border-t-transparent border-b-transparent border-r-red-500 drop-shadow-lg" />
              </div>

              <canvas
                ref={canvasRef}
                width={500}
                height={500}
                className="rounded-full shadow-2xl w-full h-auto"
              />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-2xl flex items-center justify-center">
                  <Play className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center mt-8">
              <button
                onClick={spin}
                disabled={isSpinning || winners.length >= maxWinners}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Play className="w-5 h-5 md:w-6 md:h-6" />
                {isSpinning ? 'Đang quay...' : 'Quay Thưởng'}
              </button>
              <button
                onClick={reset}
                className="bg-white text-purple-600 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2 border-2 border-purple-600"
              >
                <RotateCw className="w-5 h-5 md:w-6 md:h-6" />
                Làm Lại
              </button>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 md:p-8 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 md:w-8 md:h-8 text-yellow-500" />
              Người Trúng Thưởng
            </h2>
            
            {winners.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Sparkles className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 opacity-50" />
                <p className="text-base md:text-lg">Chưa có người trúng thưởng</p>
                <p className="text-xs md:text-sm">Nhấn &quot;Quay Thưởng&quot; để bắt đầu!</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[400px] md:max-h-[500px] overflow-y-auto">
                {winners.map((winner, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl shadow-md transform hover:scale-105 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-base md:text-lg shadow-lg">
                        #{index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800 text-base md:text-lg">{winner}</p>
                        <p className="text-xs md:text-sm text-gray-600">Giải thưởng #{index + 1}</p>
                      </div>
                      <Trophy className="w-6 h-6 md:w-8 md:h-8 text-yellow-500" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        .animate-confetti {
          animation: confetti 3s linear forwards;
        }
      `}</style>
    </div>
  );
};

export default LuckySpinWheel;