from datetime import datetime
import os


def generate_report(video_name, statistics, risk):
    os.makedirs("backend/reports", exist_ok=True)

    report_path = f"backend/reports/{video_name}.txt"

    current_time = datetime.now().strftime("%d %b %Y, %I:%M %p")

    with open(report_path, "w") as report:

        report.write("Disaster Response Command Center Report\n\n")

        report.write(f"Video Name : {video_name}\n")
        report.write(f"Generated On : {current_time}\n\n")

        report.write("Statistics\n")
        report.write("-------------------------\n")
        report.write(f"Frames Analyzed : {statistics['frames_analyzed']}\n")
        report.write(f"Maximum People : {statistics['max_people']}\n")
        report.write(f"Average People : {statistics['average_people']}\n")
        report.write(f"Maximum Vehicles : {statistics['max_vehicles']}\n")
        report.write(f"Average Vehicles : {statistics['average_vehicles']}\n\n")

        report.write("Peak Objects\n")
        report.write("-------------------------\n")

        for obj, count in statistics["peak_objects"].items():
            report.write(f"{obj.capitalize()} : {count}\n")

        report.write("\nRisk Analysis\n")
        report.write("-------------------------\n")
        report.write(f"Crowd Density : {risk['crowd_density']}\n")
        report.write(f"Traffic Level : {risk['traffic_level']}\n")
        report.write(f"Overall Risk : {risk['risk_level']}\n")

    return report_path