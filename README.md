# Disaster Response Command Center

A full-stack web application that analyzes uploaded videos using computer vision to detect objects, generate statistics, estimate risk levels, and visualize the results through an interactive dashboard.

---

## Dashboard

![Dashboard](images/dashboard.png)

---

## Overview

The Disaster Response Command Center is a computer vision application that processes uploaded videos to provide quick situational insights. It combines object detection, statistical analysis, and risk assessment to summarize the contents of a video through a web dashboard.

The application is built using a React frontend, a FastAPI backend, a PostgreSQL database, and the YOLO object detection model.

---

## Features

- Upload videos for analysis
- AI-based object detection using YOLO
- Automatic statistics generation
- Risk assessment based on detected activity
- Interactive dashboard with charts
- PostgreSQL database integration
- REST API built with FastAPI

---

## Tech Stack

### Frontend

- React
- Vite
- Axios
- Recharts
- CSS

### Backend

- FastAPI
- Python
- OpenCV
- Ultralytics YOLO

### Database

- PostgreSQL
- SQLAlchemy

---

## Project Architecture

```mermaid
flowchart TD

A[User]

A --> B[React Frontend]

B --> C[FastAPI Backend]

C --> D[Video Upload]

D --> E[YOLO Object Detection]

E --> F[Statistics Generation]

F --> G[Risk Assessment]

G --> H[(PostgreSQL)]

H --> I[Dashboard Results]
```

---

## Folder Structure

```text
disaster-response-command-center
│
├── backend
│   ├── app
│   │   ├── ai
│   │   ├── database
│   │   ├── routers
│   │   └── services
│   ├── reports
│   └── requirements.txt
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── styles
│   └── package.json
│
├── images
│   ├── dashboard.png
│   └── output.png
│
└── README.md
```

---

## Workflow

1. Upload a video through the dashboard.
2. The backend extracts and processes the video.
3. YOLO performs object detection.
4. Detection results are converted into statistics.
5. The application estimates the overall risk level.
6. Results are stored in PostgreSQL.
7. The frontend displays the analysis through charts and summary cards.

---

## Sample Output

![Analysis Output](images/output.png)

The application generates information such as:

- Frames analyzed
- Maximum detected people
- Maximum detected vehicles
- Peak detected object classes
- Crowd density
- Traffic level
- Overall risk level

---

## Installation

### Clone the repository

```bash
git clone https://github.com/NovemberKid/disaster-response-command-center.git
```

### Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Future Improvements

- Live camera support
- Real-time video streaming
- Heatmap visualization
- User authentication
- Historical report search
- Geolocation support
- Exportable PDF reports
- Role-based dashboard access

---

## License

This project was developed for educational purposes.
