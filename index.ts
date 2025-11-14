import concurrently from 'concurrently';

const commands = [
   {
      name: 'server',
      command: 'bun run --cwd packages/server dev',
      prefixColor: 'blue',
   },
   {
      name: 'client',
      command: 'bun run --cwd packages/client dev',
      prefixColor: 'green',
   },
];

concurrently(commands, {
   prefix: '[{name}]',
   killOthersOn: ['failure'],
   restartTries: 0,
}).result.catch((error) => {
   console.error('Error running commands:', error);
   process.exit(1);
});
