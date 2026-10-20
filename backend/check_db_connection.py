import asyncio
import re
import sys
from sqlalchemy import text

from app.core.config import settings
from app.core.database import engine


def sanitize_message(msg: str) -> str:
    """Mask any potential credentials or URLs from error strings."""
    return re.sub(r"://([^:]+):([^@]+)@", r"://\1:***@", msg)


async def check_connection() -> bool:
    print("[INFO] Testing database connectivity using configured async engine...")
    try:
        async with engine.connect() as connection:
            result = await connection.execute(text("SELECT 1"))
            scalar_result = result.scalar()

            if scalar_result == 1:
                print("[SUCCESS] Database connection successful! Query 'SELECT 1' returned 1.")
                return True
            else:
                print(f"[UNEXPECTED] Query executed but returned unexpected result: {scalar_result}")
                return False
    except Exception as exc:
        clean_error = sanitize_message(str(exc))
        print(f"[ERROR] Connection failed ({type(exc).__name__}): {clean_error}")
        return False
    finally:
        await engine.dispose()
        print("[INFO] Database engine disposed and connection closed safely.")


if __name__ == "__main__":
    success = asyncio.run(check_connection())
    sys.exit(0 if success else 1)
