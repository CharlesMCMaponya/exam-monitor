# AI Examination Monitoring System

> An AI-assisted examination monitoring system that flags unusual learner activity for **human review**.  
> The system never declares a learner guilty; it assists invigilators.

**Project Owner:** Mr Charles

**Project created by Mr Charles**

## Status

Phase 2 — Environment Preparation.

## Stack

- Backend: Python 3.11, FastAPI, OpenCV, YOLO11n, MediaPipe (CPU-only)
- Database: PostgreSQL
- Frontend: React (Vite)
- Tooling: Git, GitHub, VS Code

## Repository layout

- `backend/` — FastAPI application and AI workers
- `frontend/` — React UI
- `docs/` — SRS, architecture, guides
- `models/` — YOLO weights (git-ignored)
- `scripts/` — setup / utility scripts
- `tests/` — unit and integration tests

## Hardware target

Lenovo ThinkPad, Intel i5-8350U, ~24 GB RAM, Intel UHD 620 (no CUDA). All AI runs on CPU.

## Licence / attribution

Project created by Mr Charles.