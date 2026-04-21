# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# from api.chatbot_api import router as chatbot_router
# from api.crop_api import router as crop_router
# from api.fertilizer_api import router as fertilizer_router
# from api.disease_api import router as disease_router
# from api.imagegen_api import router as image_router
# from api.weather_api import router as weather_router

# app = FastAPI(title="Agri Sakhi AI API")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# app.include_router(chatbot_router)
# app.include_router(crop_router)
# app.include_router(fertilizer_router)
# app.include_router(disease_router)
# app.include_router(image_router)
# app.include_router(weather_router)


# @app.get("/")
# def home():
#     return {"message": "Agri Sakhi AI Backend Running"}

# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db

from api.chatbot_api     import router as chatbot_router
from api.crop_api        import router as crop_router
from api.fertilizer_api  import router as fertilizer_router
from api.disease_api     import router as disease_router
from api.imagegen_api    import router as image_router
from api.weather_api     import router as weather_router
from api.history_api     import router as history_router   # NEW

app = FastAPI(title="Agri Sakhi AI API")

# Initialize database on startup
@app.on_event("startup")
def startup():
    init_db()
    print("✅ Database initialized — agrisakhi.db created")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chatbot_router)
app.include_router(crop_router)
app.include_router(fertilizer_router)
app.include_router(disease_router)
app.include_router(image_router)
app.include_router(weather_router)
app.include_router(history_router)   # NEW

@app.get("/")
def home():
    return {"message": "Agri Sakhi AI Backend Running"}