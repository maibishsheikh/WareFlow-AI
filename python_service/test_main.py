from fastapi.testclient import TestClient
from python_service.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["ok"] is True
    assert data["service"] == "wareflow-python-optimizer"


def test_optimize_endpoint():
    payload = {
        "inventory": [
            {
                "sku": "SKU-1001",
                "name": "Eco Solar Battery",
                "stock": 120,
                "capacity": 500,
                "safetyStock": 40,
                "leadTimeDays": 3,
                "demandHistory": [10, 15, 20, 25, 30],
                "supplier": "SolarTech",
                "zone": "Zone A",
            }
        ],
        "orders": [],
        "routes": [
            {
                "id": "R-1",
                "name": "Route Alpha",
                "priority": "urgent",
                "distanceKm": 50,
                "capacityUnits": 300,
                "demandShare": 0.5,
            }
        ],
        "policy": {
            "demandMultiplier": 120,
            "leadTimeDays": 4,
            "serviceLevel": 95,
            "sustainabilityWeight": 30,
        },
    }
    response = client.post("/optimize", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["engine"] == "python-fastapi"
    assert len(data["forecasts"]) == 1
    assert data["forecasts"][0]["sku"] == "SKU-1001"
    assert len(data["dispatchWaves"]) == 1
    assert "insights" in data
