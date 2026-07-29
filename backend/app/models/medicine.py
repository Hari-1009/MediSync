import uuid
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import String, Text, Boolean, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID

from app.database.base import Base, UUIDMixin, TimestampMixin

if TYPE_CHECKING:
    from app.models.interaction import Favorite


class Category(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "categories"

    name: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    slug: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    icon: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    # Relationships
    medicines: Mapped[List["Medicine"]] = relationship("Medicine", back_populates="category")


class Manufacturer(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "manufacturers"

    name: Mapped[str] = mapped_column(String(150), unique=True, index=True, nullable=False)
    country: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    contact_email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    website: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    # Relationships
    medicines: Mapped[List["Medicine"]] = relationship("Medicine", back_populates="manufacturer")


class Medicine(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "medicines"

    name: Mapped[str] = mapped_column(String(200), index=True, nullable=False)
    generic_name: Mapped[str] = mapped_column(String(200), index=True, nullable=False)
    composition: Mapped[str] = mapped_column(Text, nullable=False)
    strength: Mapped[str] = mapped_column(String(100), nullable=False)
    uses: Mapped[str] = mapped_column(Text, nullable=False)
    side_effects: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    storage_info: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    is_prescription_required: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    # Foreign Keys
    category_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("categories.id", ondelete="SET NULL"), nullable=True, index=True
    )
    manufacturer_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("manufacturers.id", ondelete="SET NULL"), nullable=True, index=True
    )

    # Relationships
    category: Mapped[Optional["Category"]] = relationship("Category", back_populates="medicines")
    manufacturer: Mapped[Optional["Manufacturer"]] = relationship("Manufacturer", back_populates="medicines")
    favorites: Mapped[List["Favorite"]] = relationship("Favorite", back_populates="medicine", cascade="all, delete-orphan")

    __table_args__ = (
        Index("idx_medicine_name_generic", "name", "generic_name"),
    )
