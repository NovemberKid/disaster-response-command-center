import cv2
from ultralytics import YOLO

model = YOLO("yolov8n.pt")


def detect_objects(video_path):
    cap = cv2.VideoCapture(video_path)

    all_frame_detections = []

    frame_number = 0

    while cap.isOpened():
        success, frame = cap.read()

        if not success:
            break

        frame_number += 1

        # Process every 10th frame
        if frame_number % 10 != 0:
            continue

        results = model(frame, verbose=False)

        frame_detections = []

        for result in results:
            for box in result.boxes:
                class_id = int(box.cls[0])

                frame_detections.append(
                    result.names[class_id]
                )

        all_frame_detections.append(frame_detections)

    cap.release()

    return all_frame_detections