// Start the server which serves both frontend and backend on port 5173
import { spawn } from 'child_process';

const server = spawn('bun', ['run', '--cwd', 'packages/server', 'dev'], {
   stdio: 'inherit',
   shell: true,
});

server.on('error', (error) => {
   console.error('Error starting server:', error);
   process.exit(1);
});

process.on('SIGINT', () => {
   server.kill();
   process.exit(0);
});
