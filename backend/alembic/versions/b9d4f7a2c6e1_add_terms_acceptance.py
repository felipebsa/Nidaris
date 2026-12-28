"""store when and which terms each landlord accepted

Revision ID: b9d4f7a2c6e1
Revises: c4b8e2f6a1d9
Create Date: 2026-12-28 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = 'b9d4f7a2c6e1'
down_revision: Union[str, None] = 'c4b8e2f6a1d9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # vazias em quem criou a conta antes dos termos
    op.add_column('landlords', sa.Column('terms_version', sa.String(length=20), nullable=True))
    op.add_column('landlords', sa.Column('terms_accepted_at', sa.DateTime(), nullable=True))


def downgrade() -> None:
    op.drop_column('landlords', 'terms_accepted_at')
    op.drop_column('landlords', 'terms_version')
