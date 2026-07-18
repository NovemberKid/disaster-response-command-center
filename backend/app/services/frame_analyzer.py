from collections import Counter


def analyze_frame(frame_detections):
    counter = Counter(frame_detections)

    vehicle_classes = {
        "car",
        "bus",
        "truck",
        "motorcycle"
    }

    vehicles = sum(
        counter[obj]
        for obj in vehicle_classes
    )

    people = counter["person"]

    return {
        "people": people,
        "vehicles": vehicles,
        "objects": dict(counter)
    }