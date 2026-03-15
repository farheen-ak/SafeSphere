from pydantic import BaseModel


class SafetyInput(BaseModel):
    streetlights: int
    crime_rate: float
    crowd_density: float


class RouteRequest(BaseModel):
    start: str
    destination: str


class RouteResponse(BaseModel):
    start: str
    destination: str
    safest_route: list
    safety_score: float