from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str

    cors_origins: list[str] = ["http://localhost:5173"]
    jwt_secret_key: str
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60*24*7

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()