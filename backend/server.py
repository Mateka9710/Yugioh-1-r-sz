from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import bcrypt
from jose import JWTError, jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET', 'yugioh-magyarorszag-super-secret-key-2024')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_DAYS = 30

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer(auto_error=False)

# Level thresholds based on message count
LEVEL_THRESHOLDS = [
    (0, "Kezdő Párbajozó", "#808080"),
    (10, "Tanuló Párbajozó", "#4CAF50"),
    (25, "Haladó Párbajozó", "#2196F3"),
    (50, "Tapasztalt Párbajozó", "#9C27B0"),
    (100, "Mester Párbajozó", "#FF9800"),
    (200, "Elit Párbajozó", "#F44336"),
    (500, "Legenda Párbajozó", "#FFD700"),
    (1000, "A Fáraó", "#E91E63"),
]

def get_level_info(message_count: int):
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

# Password hashing
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

# JWT functions
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(days=ACCESS_TOKEN_EXPIRE_DAYS))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return None

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Nincs bejelentkezve")
    
    payload = decode_token(credentials.credentials)
    if not payload:
        raise HTTPException(status_code=401, detail="Érvénytelen token")
    
    user_id = payload.get("user_id")
    user_data = await db.accounts.find_one({"id": user_id})
    if not user_data:
        raise HTTPException(status_code=401, detail="Felhasználó nem található")
    
    return Account(**user_data)

async def get_current_user_optional(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    
    payload = decode_token(credentials.credentials)
    if not payload:
        return None
    
    user_id = payload.get("user_id")
    user_data = await db.accounts.find_one({"id": user_id})
    if not user_data:
        return None
    
    return Account(**user_data)

# ============ MODELS ============

# Account (main user account with email/password)
class Account(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    password_hash: str
    username: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: datetime = Field(default_factory=datetime.utcnow)
    is_premium: bool = False
    subscription_type: str = "free"  # free, basic, premium
    subscription_expires: Optional[datetime] = None

class AccountRegister(BaseModel):
    email: EmailStr
    password: str
    username: str

class AccountLogin(BaseModel):
    email: EmailStr
    password: str

class AccountResponse(BaseModel):
    id: str
    email: str
    username: str
    is_premium: bool
    subscription_type: str
    created_at: datetime

class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: AccountResponse

# Profile (sub-profiles under an account, like Netflix)
class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    account_id: str
    name: str
    avatar: str = ""
    avatar_id: str = "yugi"
    message_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_kids: bool = False

class ProfileCreate(BaseModel):
    name: str
    avatar: str = ""
    avatar_id: str = "yugi"
    is_kids: bool = False

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    avatar: Optional[str] = None
    avatar_id: Optional[str] = None
    is_kids: Optional[bool] = None

class ProfileResponse(BaseModel):
    id: str
    account_id: str
    name: str
    avatar: str
    avatar_id: str
    message_count: int
    level: int
    title: str
    color: str
    next_threshold: Optional[int]
    is_kids: bool
    created_at: datetime

# Chat Message
class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    profile_id: str
    profile_name: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    level: int = 1
    title: str = "Kezdő Párbajozó"
    color: str = "#808080"

class ChatMessageCreate(BaseModel):
    profile_id: str
    message: str

class ChatMessageResponse(BaseModel):
    id: str
    profile_id: str
    profile_name: str
    message: str
    timestamp: datetime
    level: int
    title: str
    color: str

# Favorites
class Favorite(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    profile_id: str
    series_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class FavoriteCreate(BaseModel):
    profile_id: str
    series_id: str

# Watch History
class WatchHistory(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    profile_id: str
    series_id: str
    episode_id: str
    watched_at: datetime = Field(default_factory=datetime.utcnow)
    progress: int = 0

class WatchHistoryCreate(BaseModel):
    profile_id: str
    series_id: str
    episode_id: str
    progress: int = 0

# ============ ENDPOINTS ============

# Root
@api_router.get("/")
async def root():
    return {"message": "Yu-Gi-Oh! Magyarország API"}

# ============ AUTH ENDPOINTS ============

@api_router.post("/auth/register", response_model=AuthResponse)
async def register(input: AccountRegister):
    # Check if email exists
    existing = await db.accounts.find_one({"email": input.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Ez az email cím már regisztrálva van")
    
    # Check if username exists
    existing_username = await db.accounts.find_one({"username": input.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Ez a felhasználónév már foglalt")
    
    # Validate password
    if len(input.password) < 6:
        raise HTTPException(status_code=400, detail="A jelszónak legalább 6 karakter hosszúnak kell lennie")
    
    # Create account
    account = Account(
        email=input.email.lower(),
        password_hash=hash_password(input.password),
        username=input.username
    )
    await db.accounts.insert_one(account.dict())
    
    # Create default profile
    default_profile = Profile(
        account_id=account.id,
        name=input.username,
        avatar="",
        avatar_id="yugi"
    )
    await db.profiles.insert_one(default_profile.dict())
    
    # Create token
    token = create_access_token({"user_id": account.id})
    
    return AuthResponse(
        access_token=token,
        user=AccountResponse(
            id=account.id,
            email=account.email,
            username=account.username,
            is_premium=account.is_premium,
            subscription_type=account.subscription_type,
            created_at=account.created_at
        )
    )

@api_router.post("/auth/login", response_model=AuthResponse)
async def login(input: AccountLogin):
    # Find account
    account_data = await db.accounts.find_one({"email": input.email.lower()})
    if not account_data:
        raise HTTPException(status_code=401, detail="Hibás email vagy jelszó")
    
    account = Account(**account_data)
    
    # Verify password
    if not verify_password(input.password, account.password_hash):
        raise HTTPException(status_code=401, detail="Hibás email vagy jelszó")
    
    # Update last login
    await db.accounts.update_one(
        {"id": account.id},
        {"$set": {"last_login": datetime.utcnow()}}
    )
    
    # Create token
    token = create_access_token({"user_id": account.id})
    
    return AuthResponse(
        access_token=token,
        user=AccountResponse(
            id=account.id,
            email=account.email,
            username=account.username,
            is_premium=account.is_premium,
            subscription_type=account.subscription_type,
            created_at=account.created_at
        )
    )

@api_router.get("/auth/me", response_model=AccountResponse)
async def get_me(current_user: Account = Depends(get_current_user)):
    return AccountResponse(
        id=current_user.id,
        email=current_user.email,
        username=current_user.username,
        is_premium=current_user.is_premium,
        subscription_type=current_user.subscription_type,
        created_at=current_user.created_at
    )

@api_router.post("/auth/logout")
async def logout():
    return {"message": "Sikeres kijelentkezés"}

# ============ PROFILE ENDPOINTS ============

@api_router.get("/profiles", response_model=List[ProfileResponse])
async def get_profiles(current_user: Account = Depends(get_current_user)):
    profiles = await db.profiles.find({"account_id": current_user.id}).to_list(10)
    result = []
    for p in profiles:
        profile = Profile(**p)
        level_info = get_level_info(profile.message_count)
        result.append(ProfileResponse(
            id=profile.id,
            account_id=profile.account_id,
            name=profile.name,
            avatar=profile.avatar,
            avatar_id=profile.avatar_id,
            message_count=profile.message_count,
            level=level_info["level"],
            title=level_info["title"],
            color=level_info["color"],
            next_threshold=level_info["next_threshold"],
            is_kids=profile.is_kids,
            created_at=profile.created_at
        ))
    return result

@api_router.post("/profiles", response_model=ProfileResponse)
async def create_profile(input: ProfileCreate, current_user: Account = Depends(get_current_user)):
    # Check profile limit (max 5 profiles)
    profile_count = await db.profiles.count_documents({"account_id": current_user.id})
    if profile_count >= 5:
        raise HTTPException(status_code=400, detail="Maximum 5 profil hozható létre")
    
    profile = Profile(
        account_id=current_user.id,
        name=input.name,
        avatar=input.avatar,
        avatar_id=input.avatar_id,
        is_kids=input.is_kids
    )
    await db.profiles.insert_one(profile.dict())
    
    level_info = get_level_info(0)
    return ProfileResponse(
        id=profile.id,
        account_id=profile.account_id,
        name=profile.name,
        avatar=profile.avatar,
        avatar_id=profile.avatar_id,
        message_count=0,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        next_threshold=level_info["next_threshold"],
        is_kids=profile.is_kids,
        created_at=profile.created_at
    )

@api_router.put("/profiles/{profile_id}", response_model=ProfileResponse)
async def update_profile(profile_id: str, input: ProfileUpdate, current_user: Account = Depends(get_current_user)):
    # Verify profile belongs to user
    profile_data = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile_data:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    update_data = {}
    if input.name is not None:
        update_data["name"] = input.name
    if input.avatar is not None:
        update_data["avatar"] = input.avatar
    if input.avatar_id is not None:
        update_data["avatar_id"] = input.avatar_id
    if input.is_kids is not None:
        update_data["is_kids"] = input.is_kids
    
    if update_data:
        await db.profiles.update_one({"id": profile_id}, {"$set": update_data})
    
    profile_data = await db.profiles.find_one({"id": profile_id})
    profile = Profile(**profile_data)
    level_info = get_level_info(profile.message_count)
    
    return ProfileResponse(
        id=profile.id,
        account_id=profile.account_id,
        name=profile.name,
        avatar=profile.avatar,
        avatar_id=profile.avatar_id,
        message_count=profile.message_count,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        next_threshold=level_info["next_threshold"],
        is_kids=profile.is_kids,
        created_at=profile.created_at
    )

@api_router.delete("/profiles/{profile_id}")
async def delete_profile(profile_id: str, current_user: Account = Depends(get_current_user)):
    # Verify profile belongs to user
    profile_data = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile_data:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    # Check if this is the last profile
    profile_count = await db.profiles.count_documents({"account_id": current_user.id})
    if profile_count <= 1:
        raise HTTPException(status_code=400, detail="Legalább egy profilnak maradnia kell")
    
    # Delete profile
    await db.profiles.delete_one({"id": profile_id})
    
    # Delete related data
    await db.favorites.delete_many({"profile_id": profile_id})
    await db.watch_history.delete_many({"profile_id": profile_id})
    
    return {"message": "Profil sikeresen törölve"}

@api_router.get("/profiles/{profile_id}", response_model=ProfileResponse)
async def get_profile(profile_id: str, current_user: Account = Depends(get_current_user)):
    profile_data = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile_data:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    profile = Profile(**profile_data)
    level_info = get_level_info(profile.message_count)
    
    return ProfileResponse(
        id=profile.id,
        account_id=profile.account_id,
        name=profile.name,
        avatar=profile.avatar,
        avatar_id=profile.avatar_id,
        message_count=profile.message_count,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"],
        next_threshold=level_info["next_threshold"],
        is_kids=profile.is_kids,
        created_at=profile.created_at
    )

# ============ CHAT ENDPOINTS ============

@api_router.post("/chat", response_model=ChatMessageResponse)
async def send_message(input: ChatMessageCreate, current_user: Account = Depends(get_current_user)):
    # Verify profile belongs to user
    profile_data = await db.profiles.find_one({"id": input.profile_id, "account_id": current_user.id})
    if not profile_data:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    profile = Profile(**profile_data)
    
    # Increment message count
    new_count = profile.message_count + 1
    await db.profiles.update_one(
        {"id": input.profile_id},
        {"$set": {"message_count": new_count}}
    )
    
    level_info = get_level_info(new_count)
    
    message = ChatMessage(
        profile_id=input.profile_id,
        profile_name=profile.name,
        message=input.message,
        level=level_info["level"],
        title=level_info["title"],
        color=level_info["color"]
    )
    
    await db.chat_messages.insert_one(message.dict())
    
    return ChatMessageResponse(
        id=message.id,
        profile_id=message.profile_id,
        profile_name=message.profile_name,
        message=message.message,
        timestamp=message.timestamp,
        level=message.level,
        title=message.title,
        color=message.color
    )

@api_router.get("/chat", response_model=List[ChatMessageResponse])
async def get_messages(limit: int = 50):
    messages = await db.chat_messages.find().sort("timestamp", -1).limit(limit).to_list(limit)
    messages.reverse()
    return [ChatMessageResponse(**msg) for msg in messages]

# ============ FAVORITES ENDPOINTS ============

@api_router.post("/favorites")
async def add_favorite(input: FavoriteCreate, current_user: Account = Depends(get_current_user)):
    # Verify profile
    profile = await db.profiles.find_one({"id": input.profile_id, "account_id": current_user.id})
    if not profile:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    existing = await db.favorites.find_one({
        "profile_id": input.profile_id,
        "series_id": input.series_id
    })
    if existing:
        return {"status": "already_exists", "id": existing["id"]}
    
    favorite = Favorite(profile_id=input.profile_id, series_id=input.series_id)
    await db.favorites.insert_one(favorite.dict())
    return {"status": "created", "id": favorite.id}

@api_router.delete("/favorites/{profile_id}/{series_id}")
async def remove_favorite(profile_id: str, series_id: str, current_user: Account = Depends(get_current_user)):
    # Verify profile
    profile = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    result = await db.favorites.delete_one({
        "profile_id": profile_id,
        "series_id": series_id
    })
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Kedvenc nem található")
    return {"status": "deleted"}

@api_router.get("/favorites/{profile_id}")
async def get_favorites(profile_id: str, current_user: Account = Depends(get_current_user)):
    # Verify profile
    profile = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    favorites = await db.favorites.find({"profile_id": profile_id}).to_list(100)
    return [f["series_id"] for f in favorites]

# ============ WATCH HISTORY ENDPOINTS ============

@api_router.post("/watch-history")
async def add_watch_history(input: WatchHistoryCreate, current_user: Account = Depends(get_current_user)):
    # Verify profile
    profile = await db.profiles.find_one({"id": input.profile_id, "account_id": current_user.id})
    if not profile:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    existing = await db.watch_history.find_one({
        "profile_id": input.profile_id,
        "episode_id": input.episode_id
    })
    
    if existing:
        await db.watch_history.update_one(
            {"id": existing["id"]},
            {"$set": {"progress": input.progress, "watched_at": datetime.utcnow()}}
        )
        return {"status": "updated", "id": existing["id"]}
    
    history = WatchHistory(
        profile_id=input.profile_id,
        series_id=input.series_id,
        episode_id=input.episode_id,
        progress=input.progress
    )
    await db.watch_history.insert_one(history.dict())
    return {"status": "created", "id": history.id}

@api_router.get("/watch-history/{profile_id}")
async def get_watch_history(profile_id: str, current_user: Account = Depends(get_current_user)):
    # Verify profile
    profile = await db.profiles.find_one({"id": profile_id, "account_id": current_user.id})
    if not profile:
        raise HTTPException(status_code=404, detail="Profil nem található")
    
    history = await db.watch_history.find({"profile_id": profile_id}).sort("watched_at", -1).to_list(100)
    return history

# ============ LEADERBOARD ============

@api_router.get("/leaderboard")
async def get_leaderboard():
    profiles = await db.profiles.find().sort("message_count", -1).limit(10).to_list(10)
    result = []
    for i, p in enumerate(profiles):
        profile = Profile(**p)
        level_info = get_level_info(profile.message_count)
        result.append({
            "rank": i + 1,
            "name": profile.name,
            "message_count": profile.message_count,
            "level": level_info["level"],
            "title": level_info["title"],
            "color": level_info["color"]
        })
    return result

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
