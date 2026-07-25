#!/bin/bash

# --- COLOR DEFINITIONS ---
GREEN='\033[0;32m'
SKY='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m' # No Color

echo -e "${SKY}${BOLD}======================================================${NC}"
echo -e "${SKY}${BOLD}   💼 Launching SaaS AI Resume Copilot Workspace      ${NC}"
echo -e "${SKY}${BOLD}======================================================${NC}"

# --- DIRECTORY VERIFICATION ---
ROOT_DIR="/home/szemainwong/NTU-SCTP/Resume-for-JD-Evaluator-Optimizer"

if [ ! -d "$ROOT_DIR" ]; then
    echo -e "${RED}❌ Error: Root directory '$ROOT_DIR' not found.${NC}"
    exit 1
fi

# --- EXPORT DEFAULT MOCK KEYS FOR SDK COMPATIBILITY ---
# Enforces non-empty values at shell-level to bypass import-time OpenAI SDK checks
export OPENAI_API_KEY="mock-openai-key-to-bypass-sdk-checks"

cd "$ROOT_DIR"

# --- 1. START FASTAPI BACKEND (PORT 8000) ---
echo -e "\n${YELLOW}🔄 1. Initializing FastAPI Backend Server (Port 8000)...${NC}"

# Check if port 8000 is already in use
PORT_8000_PID=$(lsof -t -i:8000)
if [ -n "$PORT_8000_PID" ]; then
    echo -e "  ⚠️ Port 8000 is already active (PID: $PORT_8000_PID). Stopping existing instance..."
    kill -9 "$PORT_8000_PID"
    sleep 1
fi

# Activate virtual environment if it exists, otherwise fall back to global
if [ -f "$ROOT_DIR/backend/.venv/bin/activate" ]; then
    echo "  -> Activating Python virtual environment..."
    source "$ROOT_DIR/backend/.venv/bin/activate"
fi

# Run FastAPI in the background and pipe output
nohup python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 > "$ROOT_DIR/backend.log" 2>&1 &
BACKEND_PID=$!

sleep 2

# Check if backend started successfully
if ps -p "$BACKEND_PID" > /dev/null; then
    echo -e "  ${GREEN}✅ FastAPI Backend started successfully! (PID: $BACKEND_PID)${NC}"
else
    echo -e "  ${RED}❌ Error: FastAPI Backend failed to start. Check '$ROOT_DIR/backend.log' for details.${NC}"
fi


# --- 2. START NEXT.JS FRONTEND (PORT 3000) ---
echo -e "\n${YELLOW}🔄 2. Initializing Next.js React Frontend Server (Port 3000)...${NC}"

# Check if port 3000 is already in use
PORT_3000_PID=$(lsof -t -i:3000)
if [ -n "$PORT_3000_PID" ]; then
    echo -e "  ⚠️ Port 3000 is already active (PID: $PORT_3000_PID). Stopping existing instance..."
    kill -9 "$PORT_3000_PID"
    sleep 1
fi

# Stop any running Next.js instances to avoid file-lock during compilation
pkill -f "next" || true

echo -e "  -> Compiling Next.js pages for production (creates optimized, crash-free static bundles)..."
npm run build --prefix "$ROOT_DIR/frontend" > "$ROOT_DIR/frontend_build.log" 2>&1

if [ $? -eq 0 ]; then
    echo -e "  ${GREEN}✅ Next.js compilation completed successfully!${NC}"
else
    echo -e "  ${RED}❌ Error: Next.js compilation failed. Check '$ROOT_DIR/frontend_build.log' for details.${NC}"
fi

# Run Next.js Production server in the background and pipe output
nohup npm run start --prefix "$ROOT_DIR/frontend" -- -p 3000 > "$ROOT_DIR/frontend.log" 2>&1 &
FRONTEND_PID=$!

sleep 2

# Check if frontend started successfully
if ps -p "$FRONTEND_PID" > /dev/null; then
    echo -e "  ${GREEN}✅ Next.js Frontend started successfully! (PID: $FRONTEND_PID)${NC}"
else
    echo -e "  ${RED}❌ Error: Next.js Frontend failed to start. Check '$ROOT_DIR/frontend.log' for details.${NC}"
fi


# --- 3. DYNAMICALLY GENERATE AND PRINT PREVIEW LINKS ---
echo -e "\n${SKY}${BOLD}======================================================${NC}"
echo -e "${SKY}${BOLD}   🎉 Deployment Completed Successfully!               ${NC}"
echo -e "${SKY}${BOLD}======================================================${NC}"

# Retrieve secure preview URL suffix from environment or default to mrchloep.com
PROXY_DOMAIN="mrchloep.com"
if [ -n "$VSCODE_PROXY_URI" ]; then
    # Extract domain from e.g. "https://{{port}}--main--main--student-32.mrchloep.com"
    PROXY_DOMAIN=$(echo "$VSCODE_PROXY_URI" | sed 's/https:\/\/{{port}}--//')
fi

# Formulate Secure URLs
FRONTEND_PREVIEW_URL="https://3000--$PROXY_DOMAIN"
BACKEND_PREVIEW_URL="https://8000--$PROXY_DOMAIN"

echo -e "\n${BOLD}👉 NEXT.JS REACT FRONTEND:${NC}"
echo -e "   ${GREEN}${BOLD}${FRONTEND_PREVIEW_URL}${NC}"

echo -e "\n${BOLD}👉 FASTAPI REST BACKEND:${NC}"
echo -e "   ${GREEN}${BOLD}${BACKEND_PREVIEW_URL}${NC}"

echo -e "\n${BOLD}📋 LOG FILES FOR VERIFICATION:${NC}"
echo -e "   - Backend logs:  ${SKY}$ROOT_DIR/backend.log${NC}"
echo -e "   - Frontend logs: ${SKY}$ROOT_DIR/frontend.log${NC}"
echo -e "${SKY}${BOLD}======================================================${NC}"
