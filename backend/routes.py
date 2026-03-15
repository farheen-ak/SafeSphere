from fastapi import APIRouter
from safety import calculate_safe_route

router = APIRouter()

@router.get("/safe-route")
def safe_route(start: str, destination: str):

    result = calculate_safe_route(start, destination)
    return result


@router.get("/safety-score")
def safety_score():

    return {
        "area": "sample_zone",
        "safety_score": 88
    }