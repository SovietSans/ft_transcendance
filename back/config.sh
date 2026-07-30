#!/bin/sh

npm install
node ace build
cp .env build
cd build
npm --omit="dev"
    
node bin/server.js
