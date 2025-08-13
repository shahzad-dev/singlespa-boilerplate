#!/bin/bash

# Start Single-SPA Development Environment
echo "🚀 Starting Single-SPA Development Environment..."
echo ""

# Function to kill background processes on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down development servers..."
    pkill -f webpack
    pkill -f "npm start"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Clean up any existing processes
echo "🧹 Cleaning up existing processes..."
pkill -f webpack 2>/dev/null
pkill -f "npm start" 2>/dev/null
sleep 2

# Start the React app in background
echo "📱 Starting React App (port 9001)..."
cd /Users/shahzad/Workspace/test/singlespa/app && npm start &
APP_PID=$!

# Wait a moment for the app to start
sleep 5

# Start the root config in background
echo "🏠 Starting Root Config (port 9000)..."
cd /Users/shahzad/Workspace/test/singlespa/main && npm start &
ROOT_PID=$!

# Wait for both to start
sleep 5

echo ""
echo "✅ Both servers should be running now!"
echo "📱 React App Bundle: http://localhost:9001/my-org-app.js"
echo "🏠 Root Config: http://localhost:9000"
echo "🔗 Integrated App: http://localhost:9000/app"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for background processes
wait
