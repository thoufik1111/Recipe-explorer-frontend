import { Box, keyframes } from "@mui/material";

const float1 = keyframes`
  0% { transform: translate(0px, 0px) rotate(0deg); }
  33% { transform: translate(30px, -30px) rotate(120deg); }
  66% { transform: translate(-20px, 20px) rotate(240deg); }
  100% { transform: translate(0px, 0px) rotate(360deg); }
`;

const float2 = keyframes`
  0% { transform: translate(0px, 0px) rotate(0deg); }
  25% { transform: translate(-25px, -25px) rotate(90deg); }
  50% { transform: translate(25px, -15px) rotate(180deg); }
  75% { transform: translate(-15px, 25px) rotate(270deg); }
  100% { transform: translate(0px, 0px) rotate(360deg); }
`;

const float3 = keyframes`
  0% { transform: translate(0px, 0px) rotate(0deg); }
  20% { transform: translate(20px, -40px) rotate(72deg); }
  40% { transform: translate(-30px, -20px) rotate(144deg); }
  60% { transform: translate(-25px, 30px) rotate(216deg); }
  80% { transform: translate(35px, 25px) rotate(288deg); }
  100% { transform: translate(0px, 0px) rotate(360deg); }
`;

export default function FloatingFoodBackground() {
  const foodItems = [
    // Row 1 - Top area
    { emoji: '🍌', animation: float1, duration: '25s', delay: '0s', top: '5%', left: '8%' },
    { emoji: '🍎', animation: float2, duration: '30s', delay: '3s', top: '12%', left: '25%' },
    { emoji: '🥑', animation: float3, duration: '28s', delay: '6s', top: '8%', left: '45%' },
    { emoji: '🍊', animation: float1, duration: '32s', delay: '9s', top: '15%', left: '65%' },
    { emoji: '🍇', animation: float2, duration: '26s', delay: '12s', top: '6%', left: '85%' },
    
    // Row 2 - Upper middle
    { emoji: '🍜', animation: float3, duration: '29s', delay: '2s', top: '25%', left: '12%' },
    { emoji: '🍲', animation: float1, duration: '27s', delay: '5s', top: '30%', left: '35%' },
    { emoji: '🥘', animation: float2, duration: '31s', delay: '8s', top: '28%', left: '58%' },
    { emoji: '🍛', animation: float3, duration: '24s', delay: '11s', top: '32%', left: '78%' },
    { emoji: '🥗', animation: float1, duration: '33s', delay: '1s', top: '22%', left: '92%' },
    
    // Row 3 - Middle
    { emoji: '🍗', animation: float2, duration: '28s', delay: '4s', top: '45%', left: '5%' },
    { emoji: '🍖', animation: float3, duration: '30s', delay: '7s', top: '48%', left: '22%' },
    { emoji: '🥩', animation: float1, duration: '26s', delay: '10s', top: '42%', left: '40%' },
    { emoji: '🍤', animation: float2, duration: '29s', delay: '13s', top: '50%', left: '60%' },
    { emoji: '🦐', animation: float3, duration: '27s', delay: '2.5s', top: '46%', left: '80%' },
    
    // Row 4 - Lower middle
    { emoji: '🍝', animation: float1, duration: '31s', delay: '6.5s', top: '62%', left: '10%' },
    { emoji: '🍕', animation: float2, duration: '25s', delay: '9.5s', top: '68%', left: '28%' },
    { emoji: '🌮', animation: float3, duration: '32s', delay: '12.5s', top: '65%', left: '48%' },
    { emoji: '🥙', animation: float1, duration: '28s', delay: '3.5s', top: '70%', left: '68%' },
    { emoji: '🥪', animation: float2, duration: '30s', delay: '7.5s', top: '63%', left: '88%' },
    
    // Row 5 - Bottom area
    { emoji: '🍰', animation: float3, duration: '27s', delay: '1.5s', top: '82%', left: '15%' },
    { emoji: '🧁', animation: float1, duration: '29s', delay: '4.5s', top: '88%', left: '35%' },
    { emoji: '🍪', animation: float2, duration: '26s', delay: '8.5s', top: '85%', left: '55%' },
    { emoji: '🍩', animation: float3, duration: '31s', delay: '11.5s', top: '90%', left: '75%' },
    
    // Scattered extras for more coverage
    { emoji: '🥐', animation: float1, duration: '33s', delay: '14s', top: '18%', left: '3%' },
    { emoji: '🥖', animation: float2, duration: '24s', delay: '16s', top: '38%', left: '95%' },
    { emoji: '🥯', animation: float3, delay: '18s', duration: '28s', top: '58%', left: '2%' },
    { emoji: '🧀', animation: float1, duration: '30s', delay: '20s', top: '78%', left: '95%' },
    { emoji: '🥛', animation: float2, duration: '26s', delay: '15s', top: '35%', left: '50%' },
    { emoji: '☕', animation: float3, duration: '29s', delay: '17s', top: '55%', left: '30%' }
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: -1,
        opacity: 0.12,
        filter: 'blur(0.5px)'
      }}
    >
      {foodItems.map((item, index) => (
        <Box
          key={index}
          sx={{
            position: 'absolute',
            top: item.top,
            left: item.left,
            fontSize: '1.8rem',
            animation: `${item.animation} ${item.duration} ease-in-out infinite`,
            animationDelay: item.delay,
            willChange: 'transform'
          }}
        >
          {item.emoji}
        </Box>
      ))}
    </Box>
  );
}