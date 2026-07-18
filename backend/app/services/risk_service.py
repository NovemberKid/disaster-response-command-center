from backend.app.config import (
    PEOPLE_LOW,
    PEOPLE_MEDIUM,
    PEOPLE_HIGH,
    VEHICLES_LOW,
    VEHICLES_MEDIUM,
    VEHICLES_HIGH,
)


def calculate_risk(statistics):
    max_people = statistics["max_people"]
    max_vehicles = statistics["max_vehicles"]

    # Crowd Density
    if max_people >= PEOPLE_HIGH:
        crowd_density = "High"
    elif max_people >= PEOPLE_MEDIUM:
        crowd_density = "Medium"
    else:
        crowd_density = "Low"

    # Traffic Level
    if max_vehicles >= VEHICLES_HIGH:
        traffic_level = "High"
    elif max_vehicles >= VEHICLES_MEDIUM:
        traffic_level = "Medium"
    else:
        traffic_level = "Low"

    # Overall Risk
    if crowd_density == "High" or traffic_level == "High":
        risk_level = "High"
    elif crowd_density == "Medium" or traffic_level == "Medium":
        risk_level = "Medium"
    else:
        risk_level = "Low"

    return {
        "crowd_density": crowd_density,
        "traffic_level": traffic_level,
        "risk_level": risk_level,
    }