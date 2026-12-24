#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const helpPath = path.join(__dirname, '..', 'deploy', 'HOW-TO-DEPLOY.txt');
process.stdout.write(fs.readFileSync(helpPath, 'utf8'));
