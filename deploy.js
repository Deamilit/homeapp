import { execSync } from 'node:child_process';

const runCommand = (x) => {
  console.log(`Start command: ${x}`);
  execSync(x, { stdio: 'inherit' });
};

runCommand('docker build -f docker/dockerfile -t homeapp:latest .');
process.chdir('.data');
runCommand('docker save -o homeapp.tar homeapp:latest');
runCommand('scp homeapp.tar homeapp:/var/homeapp/');

const sshCommand = [
  'cd /var/homeapp',
  'docker load -i homeapp.tar',
  'docker-compose up -d',
].join(' && ');
runCommand(`ssh homeapp "${sshCommand}"`);
