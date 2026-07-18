from os.path import basename

from backend.app.ai.detector import detect_objects
from backend.app.services.statistics_service import generate_statistics
from backend.app.services.risk_service import calculate_risk
from backend.app.services.report_service import generate_report
from backend.app.services.database_service import save_analysis


def process_upload(video_path, db):
    all_frame_detections = detect_objects(video_path)

    statistics = generate_statistics(all_frame_detections)

    risk = calculate_risk(statistics)

    report_path = generate_report(
        basename(video_path),
        statistics,
        risk
    )

    save_analysis(
        db=db,
        video_name=basename(video_path),
        statistics=statistics,
        risk=risk,
        report_path=report_path
    )

    return {
        "status": "success",
        "statistics": statistics,
        "risk": risk,
        "report": report_path
    }