from math import ceil
from statistics import mean
from typing import Any

from fastapi import FastAPI
from pydantic import BaseModel


app = FastAPI(title="WareFlow AI Optimizer", version="2.0.0")


class OptimizeRequest(BaseModel):
    inventory: list[dict[str, Any]]
    orders: list[dict[str, Any]]
    routes: list[dict[str, Any]]
    policy: dict[str, Any]


def weighted_forecast(history: list[float], demand_multiplier: float) -> int:
    if not history:
        return 0
    weights = list(range(1, len(history) + 1))
    weighted_total = sum(float(value) * weight for value, weight in zip(history, weights))
    value = weighted_total / sum(weights)
    trend = 1 + max(-0.08, min(0.14, (history[-1] - history[0]) / max(1, sum(history)) * 2))
    return int(round(value * trend * demand_multiplier / 100))


@app.get("/health")
def health() -> dict[str, Any]:
    return {"ok": True, "service": "wareflow-python-optimizer"}


@app.post("/optimize")
def optimize(payload: OptimizeRequest) -> dict[str, Any]:
    inventory = payload.inventory
    routes = payload.routes
    policy = payload.policy
    demand_multiplier = float(policy.get("demandMultiplier", 115))
    lead_time = float(policy.get("leadTimeDays", 4))
    service_level = float(policy.get("serviceLevel", 94))
    sustainability_weight = float(policy.get("sustainabilityWeight", 35))
    service_buffer = 1 + max(0, service_level - 80) / 100

    forecasts = []
    for item in inventory:
        forecast = weighted_forecast(item.get("demandHistory", []), demand_multiplier)
        item_lead_time = max(lead_time, float(item.get("leadTimeDays", lead_time)))
        reorder_point = int(ceil(forecast * item_lead_time + item.get("safetyStock", 0) * service_buffer))
        days_of_cover = round(item.get("stock", 0) / max(1, forecast), 1)
        risk_score = int(min(100, max(3, (reorder_point / max(1, item.get("stock", 1))) * 45)))
        forecasts.append(
            {
                "sku": item["sku"],
                "name": item["name"],
                "forecast": forecast,
                "reorderPoint": reorder_point,
                "daysOfCover": days_of_cover,
                "riskScore": risk_score,
            }
        )

    reorders = []
    for forecast in forecasts:
        item = next(entry for entry in inventory if entry["sku"] == forecast["sku"])
        target_stock = min(item["capacity"], forecast["reorderPoint"] + forecast["forecast"] * 5)
        qty = int(max(0, ceil(target_stock - item["stock"])))
        if qty > 0:
            reorders.append(
                {
                    "sku": forecast["sku"],
                    "name": forecast["name"],
                    "supplier": item.get("supplier", "Preferred supplier"),
                    "qty": qty,
                    "reason": "Critical cover gap" if forecast["daysOfCover"] < lead_time else "Reorder point reached",
                    "riskScore": forecast["riskScore"],
                }
            )
    reorders.sort(key=lambda row: row["qty"] + row["riskScore"], reverse=True)

    dispatch_waves = []
    for route in sorted(routes, key=lambda row: (row.get("priority") != "urgent", row.get("distanceKm", 0))):
        remaining = int(route.get("capacityUnits", 400))
        route_picks = []

        for forecast in sorted(forecasts, key=lambda row: row["riskScore"], reverse=True):
            item = next(entry for entry in inventory if entry["sku"] == forecast["sku"])
            protected_stock = item.get("safetyStock", 0) * 0.85
            available = max(0, int(item.get("stock", 0) - protected_stock))
            requested = int(round(forecast["forecast"] * float(route.get("demandShare", 0.2))))
            qty = min(available, requested, remaining)
            if qty > 0:
                route_picks.append(
                    {
                        "sku": item["sku"],
                        "name": item["name"],
                        "zone": item.get("zone", "NA"),
                        "qty": qty,
                    }
                )
                remaining -= qty
            if remaining <= 0:
                break

        allocated = sum(pick["qty"] for pick in route_picks)
        distance = float(route.get("distanceKm", 1))
        eco_penalty = sustainability_weight / 100 * distance * 0.18
        eta = int(round(28 + distance * 1.65 + eco_penalty))
        capacity = int(route.get("capacityUnits", 400))
        dispatch_waves.append(
            {
                "routeId": route["id"],
                "routeName": route["name"],
                "priority": route.get("priority", "standard"),
                "distanceKm": route.get("distanceKm", 0),
                "etaMinutes": eta,
                "capacityUnits": capacity,
                "allocatedUnits": allocated,
                "utilization": int(round(allocated / max(1, capacity) * 100)),
                "picks": route_picks,
            }
        )

    insights = [
        f"{len(reorders)} SKUs require replenishment under the selected service policy.",
        f"{sum(1 for wave in dispatch_waves if wave['priority'] == 'urgent')} urgent routes prioritized before standard routes.",
        f"Average stockout risk is {round(mean([row['riskScore'] for row in forecasts]), 1)} across active SKUs.",
    ]

    return {
        "engine": "python-fastapi",
        "forecasts": forecasts,
        "reorders": reorders,
        "dispatchWaves": dispatch_waves,
        "insights": insights,
    }
