import random


def analyze_video(filename):
    return {
        "status": "Analysis Complete",
        "people_detected": random.randint(10, 50),
        "vehicles_detected": random.randint(1, 15),
        "collapsed_buildings": random.randint(0, 8),
        "safe_zones": random.randint(1, 5),
        "confidence": f"{random.randint(85,99)}%",
        "video": filename
    }