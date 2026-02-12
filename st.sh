#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
PID_DIR="$ROOT_DIR/.run"
PID_FILE="$PID_DIR/st.pids"
FRONTEND_PORT="${FRONTEND_PORT:-6800}"
BACKEND_PORT="${BACKEND_PORT:-3000}"

mkdir -p "$PID_DIR"

kill_pid_if_alive() {
  local pid="$1"
  if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
    kill "$pid" 2>/dev/null || true
    sleep 1
    kill -9 "$pid" 2>/dev/null || true
  fi
}

kill_port_processes() {
  local port="$1"
  if command -v lsof >/dev/null 2>&1; then
    local pids
    pids="$(lsof -ti tcp:"$port" || true)"
    if [[ -n "$pids" ]]; then
      echo "$pids" | xargs kill -9 2>/dev/null || true
    fi
  fi
}

echo "[st.sh] stop existing processes"
if [[ -f "$PID_FILE" ]]; then
  while IFS= read -r pid; do
    kill_pid_if_alive "$pid"
  done < "$PID_FILE"
  rm -f "$PID_FILE"
fi

kill_port_processes "$FRONTEND_PORT"
kill_port_processes "$BACKEND_PORT"

echo "[st.sh] start backend"
BACKEND_PID=""
if [[ -f "$ROOT_DIR/api/package.json" ]]; then
  (
    cd "$ROOT_DIR/api"
    nohup npm run dev > "$PID_DIR/backend.log" 2>&1 &
    echo $! > "$PID_DIR/backend.pid"
  )
  BACKEND_PID="$(cat "$PID_DIR/backend.pid")"
  echo "[st.sh] backend started (pid=$BACKEND_PID)"
else
  echo "[st.sh] backend skipped: api/package.json が見つかりません（Next.js APIを使用）"
fi

echo "[st.sh] start frontend"
(
  cd "$ROOT_DIR"
  nohup npm run dev > "$PID_DIR/frontend.log" 2>&1 &
  echo $! > "$PID_DIR/frontend.pid"
)
FRONTEND_PID="$(cat "$PID_DIR/frontend.pid")"
echo "[st.sh] frontend started (pid=$FRONTEND_PID)"

{
  [[ -n "$BACKEND_PID" ]] && echo "$BACKEND_PID"
  echo "$FRONTEND_PID"
} > "$PID_FILE"

echo "[st.sh] done"
echo "frontend log: $PID_DIR/frontend.log"
if [[ -n "$BACKEND_PID" ]]; then
  echo "backend log:  $PID_DIR/backend.log"
fi
