from fastapi import FastAPI

app = FastAPI()

@app.get("/api/works")
def get_works():
    return [{"id": 1, "title": "Elegie", "composer": "Jindřich Feld"}]