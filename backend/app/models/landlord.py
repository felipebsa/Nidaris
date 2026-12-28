from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base
from datetime import datetime
from typing import Optional
from sqlalchemy import String, func
from sqlalchemy.dialects.postgresql import JSONB

class Landlord(Base):
    __tablename__ = "landlords"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()
    email: Mapped[str] = mapped_column(unique=True)
    password_hash: Mapped[str] = mapped_column()
    preferences: Mapped[Optional[dict]] = mapped_column(JSONB) # ordem e visibilidade dos blocos de cada página
    terms_version: Mapped[Optional[str]] = mapped_column(String(20)) # vazia em quem criou a conta antes dos termos
    terms_accepted_at: Mapped[Optional[datetime]] = mapped_column()
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())

