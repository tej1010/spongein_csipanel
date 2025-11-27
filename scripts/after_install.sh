#!/bin/bash

# Change ownership of the directory
sudo chown -R ubuntu:ubuntu /home/ubuntu/SpongeIn-Dashboard

# Navigate to the application directory
cd /home/ubuntu/SpongeIn-Dashboard
# Install dependencies
npm install --legacy-peer-deps -f
npm run build