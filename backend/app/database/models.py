from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.dialects.postgresql import JSONB
from datetime import datetime
from backend.app.database.database import Base


class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)

    video_name = Column(String, nullable=False)

    frames_analyzed = Column(Integer)
    max_people = Column(Integer)
    average_people = Column(Float)

    max_vehicles = Column(Integer)
    average_vehicles = Column(Float)

    peak_objects = Column(JSONB)

    crowd_density = Column(String)
    traffic_level = Column(String)
    risk_level = Column(String)

    report_path = Column(String)

    created_at = Column(DateTime, default=datetime.now)