import uuid
from typing import Optional, TYPE_CHECKING
from sqlalchemy import String, Integer, Float, Boolean, ForeignKey, Index, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime, timezone

from app.database.base import Base, UUIDMixin, TimestampMixin

if TYPE_CHECKING:
    from app.models.pharmacy import Pharmacy
    from app.models.medicine import Medicine


class PharmacyInventory(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "pharmacy_inventories"

    pharmacy_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("pharmacies.id", ondelete="CASCADE"), nullable=False, index=True
    )
    medicine_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("medicines.id", ondelete="CASCADE"), nullable=False, index=True
    )
    sku: Mapped[Optional[str]] = mapped_column(String(50), nullable=True, index=True)
    batch_number: Mapped[Optional[str]] = mapped_column(String(100), nullable=True, default="BATCH-2026-A1")
    unit: Mapped[str] = mapped_column(String(30), default="strip", nullable=False)
    stock_quantity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    purchase_price: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    price: Mapped[float] = mapped_column(Float, nullable=False)  # Selling price
    discount_percentage: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    is_available: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="in_stock", nullable=False)  # in_stock, low_stock, out_of_stock, expiring_soon
    manufacturing_date: Mapped[Optional[str]] = mapped_column(String(50), nullable=True, default="2025-01-01")
    expiry_date: Mapped[Optional[str]] = mapped_column(String(50), nullable=True, default="2027-12-31")

    # Relationships
    pharmacy: Mapped["Pharmacy"] = relationship("Pharmacy")
    medicine: Mapped["Medicine"] = relationship("Medicine")
    movements: Mapped[list["StockMovement"]] = relationship("StockMovement", back_populates="inventory", cascade="all, delete-orphan")

    __table_args__ = (
        Index("idx_pharmacy_medicine_inventory", "pharmacy_id", "medicine_id", unique=True),
    )


class StockMovement(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "stock_movements"

    inventory_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("pharmacy_inventories.id", ondelete="CASCADE"), nullable=False, index=True
    )
    pharmacy_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("pharmacies.id", ondelete="CASCADE"), nullable=False, index=True
    )
    movement_type: Mapped[str] = mapped_column(String(20), nullable=False)  # IN, OUT, ADJUST, EXPIRED
    quantity_changed: Mapped[int] = mapped_column(Integer, nullable=False)
    reason: Mapped[str] = mapped_column(String(255), default="Inventory Audit", nullable=False)
    updated_by: Mapped[str] = mapped_column(String(100), default="Pharmacy Manager", nullable=False)

    # Relationships
    inventory: Mapped["PharmacyInventory"] = relationship("PharmacyInventory", back_populates="movements")
