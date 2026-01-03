// Quick test script to emit driver location
const io = require('socket.io-client');

const socket = io('http://localhost:5000', {
  transports: ['websocket']
});

socket.on('connect', () => {
  console.log('✅ Test client connected:', socket.id);
  
  // Emit driver location every 3 seconds
  setInterval(() => {
    const location = {
      driverId: 'test-driver-123',
      lat: 6.9271 + (Math.random() * 0.01), // Simulate movement
      lng: 79.8612 + (Math.random() * 0.01)
    };
    
    console.log('📍 Emitting driver location:', location);
    socket.emit('driverLocation', location);
  }, 3000);
});

socket.on('driverLocationUpdate', (data) => {
  console.log('📥 Received location update:', data);
});

socket.on('disconnect', () => {
  console.log('❌ Disconnected');
});
