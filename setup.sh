#!/bin/bash

# Consultation Recording Manager - Quick Start Script
# This script sets up both backend and frontend

echo "=========================================="
echo "Consultation Recording Manager - Setup"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Setup Backend
echo "Setting up Backend..."
cd server

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please update the .env file with your configuration"
fi

echo "Installing backend dependencies..."
npm install

echo "✅ Backend setup complete!"
echo ""
cd ..

# Setup Frontend
echo "Setting up Frontend..."
cd client

echo "Installing frontend dependencies..."
npm install

echo "✅ Frontend setup complete!"
echo ""
cd ..

echo "=========================================="
echo "Setup Complete! 🎉"
echo "=========================================="
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd server"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd client"
echo "  npm start"
echo ""
echo "Frontend will open at http://localhost:3000"
echo "Backend will run at http://localhost:5000"
echo ""
