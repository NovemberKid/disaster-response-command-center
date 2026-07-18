from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
import shutil

from backend.app.database.database import get_db
from backend.app.services.upload_service import process_upload

router = APIRouter()


@router.post("/upload")
async def upload_video(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_path = f"backend/uploads/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    result = process_upload(file_path, db)

    return result