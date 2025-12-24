from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Level thresholds based on message count
LEVEL_THRESHOLDS = [
    (0, "Kezdő Párbajozó", "#808080"),      # Level 1
    (10, "Tanuló Párbajozó", "#4CAF50"),    # Level 2
    (25, "Haladó Párbajozó", "#2196F3"),    # Level 3
    (50, "Tapasztalt Párbajozó", "#9C27B0"), # Level 4
    (100, "Mester Párbajozó", "#FF9800"),   # Level 5
    (200, "Elit Párbajozó", "#F44336"),     # Level 6
    (500, "Legenda Párbajozó", "#FFD700"),  # Level 7
    (1000, "A Fáraó", "#E91E63"),           # Level 8
]

def get_level_info(message_count: int):
    """Get level info based on message count"""
    level = 1
    title = LEVEL_THRESHOLDS[0][1]
    color = LEVEL_THRESHOLDS[0][2]
    next_threshold = LEVEL_THRESHOLDS[1][0] if len(LEVEL_THRESHOLDS) > 1 else None
    
    for i, (threshold, t, c) in enumerate(LEVEL_THRESHOLDS):
        if message_count >= threshold:
            level = i + 1
            title = t
            color = c
            next_threshold = LEVEL_THRESHOLDS[i + 1][0] if i + 1 < len(LEVEL_THRESHOLDS) else None
    
    return {
        "level": level,
        "title": title,
        "color": color,
        "message_count": message_count,
        "next_threshold": next_threshold
    }

# Define Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    message_count: int = 0
    avatar: str = ""
    avatar_id: str = "yugi"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_seen: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    username: str
    avatar: str = ""
    avatar_id: str = "yugi"

class UserUpdate(BaseModel):
    username: Optional[str] = None
    avatar: Optional[str] = None
    avatar_id: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    username: str
    message_count: int
    level: int
    title: str
    color: str
    avatar: str
    avatar_id: str
    next_threshold: Optional[int]
    created_at: datetime

class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    username: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    level: int = 1
    title: str = "Kezdő Párbajozó"
    color: str = "#808080"

class ChatMessageCreate(BaseModel):
    user_id: str
    message: str

class ChatMessageResponse(BaseModel):
    id: str
    user_id: str
    username: str
    message: str
    timestamp: datetime
    level: int
    title: str
    color: str

class Favorite(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    series_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class FavoriteCreate(BaseModel):
    user_id: str
    series_id: str

class WatchHistory(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    series_id: str
    episode_id: str
    watched_at: datetime = Field(default_factory=datetime.utcnow)
    progress: int = 0  # percentage watched

class WatchHistoryCreate(BaseModel):
    user_id: str
    series_id: str
    episode_id: str
    progress: int = 0

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Yu-Gi-Oh! Magyarország API"}

# User endpoints
@api_router.post("/users", response_model=UserResponse)
async def create_user(input: UserCreate):
    # Check if username exists
    existing = await db.users.find_one({"username": input.username})
    if existing:
        user = User(**existing)
        level_info = get_level_info(user.message_count)
        return UserResponse(
            id=user.id,
            username=user.username,
            message_count=user.message_count,
            level=level_info["level"],
            title=level_info["title"],
            color=level_info["color"],
            avatar=user.avatar,
            avatar_id=user.avatar_id,
            next_threshold=level_info["next_threshold"],
            created_at=user.created_at
        )
    
    user = User(username=input.username, avatar=input.avatar, avatar_id=input.avatar_id)
    await db.users.insert_one(user.dict())
    level_info = get_level_info(0)
    return UserResponse(
        id=user.id,
        username=user.username,
        message_count=0,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        avatar=user.avatar,
        avatar_id=user.avatar_id,
        next_threshold=level_info["next_threshold"],
        created_at=user.created_at
    )

@api_router.put("/users/{user_id}", response_model=UserResponse)
async def update_user(user_id: str, input: UserUpdate):
    user_data = await db.users.find_one({"id": user_id})
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")
    
    update_data = {}
    if input.username is not None:
        update_data["username"] = input.username
    if input.avatar is not None:
        update_data["avatar"] = input.avatar
    if input.avatar_id is not None:
        update_data["avatar_id"] = input.avatar_id
    
    if update_data:
        await db.users.update_one({"id": user_id}, {"$set": update_data})
    
    user_data = await db.users.find_one({"id": user_id})
    user = User(**user_data)
    level_info = get_level_info(user.message_count)
    return UserResponse(
        id=user.id,
        username=user.username,
        message_count=user.message_count,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        avatar=user.avatar,
        avatar_id=user.avatar_id,
        next_threshold=level_info["next_threshold"],
        created_at=user.created_at
    )

@api_router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    user_data = await db.users.find_one({"id": user_id})
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")
    user = User(**user_data)
    level_info = get_level_info(user.message_count)
    return UserResponse(
        id=user.id,
        username=user.username,
        message_count=user.message_count,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        avatar=user.avatar,
        avatar_id=user.avatar_id,
        next_threshold=level_info["next_threshold"],
        created_at=user.created_at
    )

@api_router.get("/users", response_model=List[UserResponse])
async def get_users():
    users = await db.users.find().sort("message_count", -1).to_list(100)
    result = []
    for user_data in users:
        user = User(**user_data)
        level_info = get_level_info(user.message_count)
        result.append(UserResponse(
            id=user.id,
            username=user.username,
            message_count=user.message_count,
            level=level_info["level"],
            title=level_info["title"],
            color=level_info["color"],
            avatar=user.avatar,
            avatar_id=user.avatar_id,
            next_threshold=level_info["next_threshold"],
            created_at=user.created_at
        ))
    return result

# Profiles endpoints (local profiles for device)
@api_router.get("/profiles")
async def get_profiles():
    """Get all available profiles - these are stored client-side"""
    return {"message": "Profiles are managed client-side"}

@api_router.post("/profiles/sync")
async def sync_profile(profile_data: dict):
    """Sync profile with server user"""
    username = profile_data.get("name")
    avatar = profile_data.get("avatar", "")
    avatar_id = profile_data.get("avatarId", "yugi")
    
    if not username:
        raise HTTPException(status_code=400, detail="Profile name is required")
    
    # Check if user exists
    existing = await db.users.find_one({"username": username})
    if existing:
        # Update avatar if changed
        await db.users.update_one(
            {"username": username},
            {"$set": {"avatar": avatar, "avatar_id": avatar_id, "last_seen": datetime.utcnow()}}
        )
        user = User(**(await db.users.find_one({"username": username})))
    else:
        user = User(username=username, avatar=avatar, avatar_id=avatar_id)
        await db.users.insert_one(user.dict())
    
    level_info = get_level_info(user.message_count)
    return UserResponse(
        id=user.id,
        username=user.username,
        message_count=user.message_count,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        avatar=user.avatar,
        avatar_id=user.avatar_id,
        next_threshold=level_info["next_threshold"],
        created_at=user.created_at
    )

# Chat endpoints
@api_router.post("/chat", response_model=ChatMessageResponse)
async def send_message(input: ChatMessageCreate):
    # Get user
    user_data = await db.users.find_one({"id": input.user_id})
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")
    
    user = User(**user_data)
    
    # Increment message count
    new_count = user.message_count + 1
    await db.users.update_one(
        {"id": input.user_id},
        {"$set": {"message_count": new_count, "last_seen": datetime.utcnow()}}
    )
    
    # Get level info
    level_info = get_level_info(new_count)
    
    # Create message
    message = ChatMessage(
        user_id=input.user_id,
        username=user.username,
        message=input.message,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"]
    )
    
    await db.chat_messages.insert_one(message.dict())
    
    return ChatMessageResponse(
        id=message.id,
        user_id=message.user_id,
        username=message.username,
        message=message.message,
        timestamp=message.timestamp,
        level=message.level,
        title=message.title,
        color=message.color
    )

@api_router.get("/chat", response_model=List[ChatMessageResponse])
async def get_messages(limit: int = 50):
    messages = await db.chat_messages.find().sort("timestamp", -1).limit(limit).to_list(limit)
    messages.reverse()  # Show oldest first
    return [ChatMessageResponse(**msg) for msg in messages]

# Favorites endpoints
@api_router.post("/favorites")
async def add_favorite(input: FavoriteCreate):
    # Check if already exists
    existing = await db.favorites.find_one({
        "user_id": input.user_id,
        "series_id": input.series_id
    })
    if existing:
        return {"status": "already_exists", "id": existing["id"]}
    
    favorite = Favorite(user_id=input.user_id, series_id=input.series_id)
    await db.favorites.insert_one(favorite.dict())
    return {"status": "created", "id": favorite.id}

@api_router.delete("/favorites/{user_id}/{series_id}")
async def remove_favorite(user_id: str, series_id: str):
    result = await db.favorites.delete_one({
        "user_id": user_id,
        "series_id": series_id
    })
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Favorite not found")
    return {"status": "deleted"}

@api_router.get("/favorites/{user_id}")
async def get_favorites(user_id: str):
    favorites = await db.favorites.find({"user_id": user_id}).to_list(100)
    return [f["series_id"] for f in favorites]

# Watch history endpoints
@api_router.post("/watch-history")
async def add_watch_history(input: WatchHistoryCreate):
    # Update or insert
    existing = await db.watch_history.find_one({
        "user_id": input.user_id,
        "episode_id": input.episode_id
    })
    
    if existing:
        await db.watch_history.update_one(
            {"id": existing["id"]},
            {"$set": {"progress": input.progress, "watched_at": datetime.utcnow()}}
        )
        return {"status": "updated", "id": existing["id"]}
    
    history = WatchHistory(
        user_id=input.user_id,
        series_id=input.series_id,
        episode_id=input.episode_id,
        progress=input.progress
    )
    await db.watch_history.insert_one(history.dict())
    return {"status": "created", "id": history.id}

@api_router.get("/watch-history/{user_id}")
async def get_watch_history(user_id: str):
    history = await db.watch_history.find({"user_id": user_id}).sort("watched_at", -1).to_list(100)
    return history

# Leaderboard endpoint
@api_router.get("/leaderboard")
async def get_leaderboard():
    users = await db.users.find().sort("message_count", -1).limit(10).to_list(10)
    result = []
    for i, user_data in enumerate(users):
        user = User(**user_data)
        level_info = get_level_info(user.message_count)
        result.append({
            "rank": i + 1,
            "username": user.username,
            "message_count": user.message_count,
            "level": level_info["level"],
            "title": level_info["title"],
            "color": level_info["color"]
        })
    return result

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
