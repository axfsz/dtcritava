#!/bin/bash
PORT=${1:-3000}

# Find process ID (PID) using the port
PID=$(lsof -tiTCP:$PORT -sTCP:LISTEN)

if [ -z "$PID" ]; then
    echo "No process running on port $PORT."
else
    echo "Killing process $PID on port $PORT..."
    kill -9 $PID
    echo "Port $PORT cleared."
fi
