#!/usr/bin/env bash

set -Eeuo pipefail

readonly REPOSITORY_URL="https://github.com/alexander2003q/film-react-nest.git"
readonly DEPLOY_BRANCH="review-2"
readonly APP_DIR="/opt/film-react-nest"
readonly SWAP_FILE="/swapfile"

echo "[1/6] Installing system packages"
sudo apt-get update
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
  ca-certificates \
  curl \
  git \
  openssl \
  docker.io \
  docker-compose-v2

echo "[2/6] Starting Docker"
sudo systemctl enable --now docker

echo "[3/6] Configuring build swap"
if ! sudo swapon --show=NAME --noheadings | grep -Fxq "$SWAP_FILE"; then
  if [ ! -f "$SWAP_FILE" ]; then
    sudo fallocate -l 2G "$SWAP_FILE"
    sudo chmod 600 "$SWAP_FILE"
    sudo mkswap "$SWAP_FILE"
  fi
  sudo swapon "$SWAP_FILE"
fi

if ! grep -Fq "$SWAP_FILE none swap sw 0 0" /etc/fstab; then
  echo "$SWAP_FILE none swap sw 0 0" | sudo tee -a /etc/fstab >/dev/null
fi

echo "[4/6] Downloading application"
sudo mkdir -p "$APP_DIR"
sudo chown "$(id -u):$(id -g)" "$APP_DIR"

if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" fetch origin "$DEPLOY_BRANCH"
  git -C "$APP_DIR" switch "$DEPLOY_BRANCH"
  git -C "$APP_DIR" pull --ff-only origin "$DEPLOY_BRANCH"
elif [ -z "$(find "$APP_DIR" -mindepth 1 -maxdepth 1 -print -quit)" ]; then
  git clone --branch "$DEPLOY_BRANCH" --single-branch "$REPOSITORY_URL" "$APP_DIR"
else
  echo "Deployment directory is not empty: $APP_DIR" >&2
  exit 1
fi

echo "[5/6] Preparing environment"
cd "$APP_DIR"
if [ ! -f .env ]; then
  db_password="$(openssl rand -hex 24)"
  umask 077
  cp .env.example .env
  sed -i "s/change_me_before_deploy/$db_password/g" .env
fi

echo "[6/6] Building and starting services"
sudo docker compose up -d --build
sudo docker compose ps

echo
echo "Deployment completed: http://81.26.180.148"
