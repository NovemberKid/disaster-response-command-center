from backend.app.database.models import Analysis


def save_analysis(db, video_name, statistics, risk, report_path):

    analysis = Analysis(
        video_name=video_name,

        frames_analyzed=statistics["frames_analyzed"],
        max_people=statistics["max_people"],
        average_people=statistics["average_people"],

        max_vehicles=statistics["max_vehicles"],
        average_vehicles=statistics["average_vehicles"],

        peak_objects=statistics["peak_objects"],

        crowd_density=risk["crowd_density"],
        traffic_level=risk["traffic_level"],
        risk_level=risk["risk_level"],

        report_path=report_path
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return analysis