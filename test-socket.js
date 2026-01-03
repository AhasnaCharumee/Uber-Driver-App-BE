const io = require('socket.io-client');

console.log('🔌 Attempting to connect to http://localhost:5000...');

const socket = io('http://localhost:5000', {
  transports: ['polling', 'websocket'], // Try polling first
  reconnection: true,
  timeout: 5000
});

socket.on('connect', () => {
  console.log('✅ Connected! Socket ID:', socket.id);
  
  // Test emission
  const testLocation = {
    driverId: 'test-driver-123',
    lat: 6.9271,
    lng: 79.8612
  };
  
  console.log('📍 Sending test location:', testLocation);
  socket.emit('driverLocation', testLocation);
  
  setTimeout(() => {
    console.log('✅ Test complete. Disconnecting...');
    process.exit(0);
  }, 2000);
});

socket.on('connect_error', (error) => {
  console.error('❌ Connection error:', error.message);
  process.exit(1);
});

socket.on('driverLocationUpdate', (data) => {
  console.log('📥 Received update:', data);
});

socket.on('disconnect', (reason) => {
  console.log('🔌 Disconnected:', reason);
});

setTimeout(() => {
  console.log('⏱️ Timeout - no connection after 10s');
  process.exit(1);
}, 10000);
