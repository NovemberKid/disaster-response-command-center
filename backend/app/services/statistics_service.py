from backend.app.services.frame_analyzer import analyze_frame


def generate_statistics(all_frame_detections):
    frames_analyzed = len(all_frame_detections)

    max_people = 0
    max_vehicles = 0

    total_people = 0
    total_vehicles = 0

    peak_object_summary = {}

    for frame in all_frame_detections:

        frame_stats = analyze_frame(frame)

        people = frame_stats["people"]
        vehicles = frame_stats["vehicles"]

        max_people = max(max_people, people)
        max_vehicles = max(max_vehicles, vehicles)

        total_people += people
        total_vehicles += vehicles

        for obj, count in frame_stats["objects"].items():

            if obj not in peak_object_summary:
                peak_object_summary[obj] = count
            else:
                peak_object_summary[obj] = max(
                    peak_object_summary[obj],
                    count
                )

    average_people = (
        round(total_people / frames_analyzed, 2)
        if frames_analyzed else 0
    )

    average_vehicles = (
        round(total_vehicles / frames_analyzed, 2)
        if frames_analyzed else 0
    )

    return {
        "frames_analyzed": frames_analyzed,
        "max_people": max_people,
        "average_people": average_people,
        "max_vehicles": max_vehicles,
        "average_vehicles": average_vehicles,
        "peak_objects": peak_object_summary
    }