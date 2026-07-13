# DevMeets 🚀

> A developer networking platform that helps developers discover, connect, collaborate, and communicate in real time.

## 📖 Overview

DevMeets is a full-stack developer networking application inspired by professional networking platforms but designed specifically for software developers.

The platform enables developers to:

- Discover other developers
- Send and manage collaboration requests
- Build meaningful professional connections
- Chat in real-time with accepted connections
- Maintain a developer profile showcasing skills, projects, and social links

The project was built to solve a simple problem:

> Developers often struggle to find collaborators for projects, hackathons, open-source contributions, and learning. DevMeets provides a dedicated space to build technical connections.

---

# ✨ Features

## 🔐 Authentication & Security

- User Registration
- User Login
- JWT Authentication
- HTTP-only Cookie Sessions
- Protected Routes
- Password Hashing using bcrypt
- Change Password Functionality
- Strong Password Validation

---

## 👤 Developer Profiles

Users can create and maintain professional developer profiles containing:

- Name
- Profile Photo
- Role
- College
- Location
- Skills
- About Section
- GitHub Profile
- LinkedIn Profile
- Collaboration Status

Real-time profile preview while editing.

---

## 🤝 Developer Discovery Feed

A swipe-style networking feed where users can:

- View developer profiles
- Send collaboration requests
- Pass on profiles
- Discover new developers continuously

The feed automatically excludes:

- Existing connections
- Already requested users
- Self profile

---

## 📨 Connection Requests

Incoming collaboration requests can be:

- Accepted
- Rejected

Accepted requests instantly create professional connections between users.

---

## 🔗 Connections Management

Users can:

- View all accepted connections
- Visit developer profiles
- Open chats directly
- Remove connections

Removing a connection automatically disables chat access until a new connection is established.

---

## 💬 Real-Time Chat

### Built using Socket.IO

Features:

- Real-time messaging
- Instant message delivery
- Persistent chat history
- Automatic chat room generation
- Message timestamps
- Auto-scroll to latest message
- Connection-based chat authorization

Only accepted connections can communicate.

---

## 🛡 Chat Authorization

DevMeets prevents unauthorized communication.

A user can only access a chat if:

```text
Connection Status = Accepted
```

Authorization is enforced on:

- REST APIs
- Socket Connections

This prevents direct URL manipulation and unauthorized room access.

---

## 🔄 Real-Time Updates

Socket.IO powers:

- Room-based communication
- Live message delivery
- Multi-user synchronization

Chat rooms are generated deterministically using both user IDs.

---

## 🎨 Modern UI/UX

Built using:

- React
- Tailwind CSS
- DaisyUI

Features include:

- Responsive Design
- Mobile Friendly Layout
- Empty State Screens
- Loading Screens
- Toast Notifications
- Professional Dashboard Styling

---

# 🏗 System Architecture

```text
Frontend (React + Redux)
        │
        ▼
Node.js + Express REST APIs
        │
        ▼
MongoDB Database
        │
        ▼
Socket.IO Server
```

---

# 🧰 Tech Stack

## Frontend

- React.js
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- DaisyUI
- React Icons
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- Socket.IO
- JWT Authentication
- bcrypt

---

## Database

- MongoDB
- Mongoose ODM

---

# 📂 Database Design

## User

```js
{
  firstName,
  lastName,
  email,
  password,
  age,
  gender,
  about,
  skills,
  photoUrl,
  college,
  role,
  github,
  linkedin,
  isOpenToCollaborate
}
```

---

## ConnectionRequest

```js
{
  fromUserId,
  toUserId,
  status
}
```

Status values:

```text
interested
ignored
accepted
rejected
```

---

## Chat

```js
{
  participants: [],
  messages: [
    {
      senderId,
      text,
      createdAt,
      updatedAt
    }
  ]
}
```

---

# ⚙️ Key Engineering Decisions

## 1. Embedded Messages

Messages are stored inside Chat documents.

Benefits:

- Simpler architecture
- Faster retrieval
- Fewer database queries

Ideal for MVP-scale applications.

---

## 2. Connection-Based Chat Authorization

Instead of allowing any user to message anyone:

```text
User A
    ↓
Connection Request
    ↓
Accepted
    ↓
Chat Enabled
```

This significantly reduces spam and creates meaningful interactions.

---

## 3. Deterministic Chat Rooms

Room IDs are generated using both participant IDs.

```js
[userId, targetUserId]
  .sort()
  .join("_");
```

This ensures:

- One room per conversation
- Consistent room generation
- No duplicate chat threads

---

## 4. Redux State Management

Redux is used for:

- User Session
- Feed Data
- Requests
- Connections

Benefits:

- Centralized state
- Predictable updates
- Cleaner component structure

---

# 🚀 API Endpoints

## Authentication

```http
POST /signup
POST /login
POST /logout
```

---

## Profile

```http
GET    /profile/view
PATCH  /profile/edit
PATCH  /profile/password
```

---

## Feed

```http
GET /feed
```

---

## Requests

```http
POST /request/send/:status/:userId
POST /request/review/:status/:requestId
GET  /user/requests
```

---

## Connections

```http
GET    /user/connections
DELETE /connection/:targetUserId
```

---

## Chat

```http
GET /chat/:targetUserId
```

---

# 🔌 Socket Events

## Client → Server

```text
joinChat
sendMessage
```

---

## Server → Client

```text
messageReceived
```

-----------------------


# 🎯 Challenges Solved

### Real-Time Communication

Implemented room-based communication using Socket.IO while maintaining persistent chat history.

---

### Chat Security

Created reusable authorization logic ensuring that only accepted connections can access chat functionality.

---

### State Persistence

Designed Redux flow to reload authenticated user data after page refresh without breaking protected routes.

---

### User Experience

Added:

- Loading states
- Empty states
- Toast notifications
- Auto-scroll chat behavior

to improve usability.

---

# 🔮 Future Enhancements

- Online/Offline Presence
- Typing Indicators
- Read Receipts
- User Search
- Notifications
- Group Chats
- AI-based Developer Recommendations
- Project Collaboration Boards
- File Sharing in Chat
- Video Calling

---

# 📈 Learning Outcomes

This project helped strengthen understanding of:

- Full Stack Development
- REST API Design
- Authentication & Authorization
- Real-Time Systems
- WebSockets
- MongoDB Data Modeling
- Redux State Management
- React Performance Patterns
- Production-Ready UI Design

---

# 👨‍💻 Author

**Anurag Kumar**
---

## ⭐ If you found this project interesting, consider giving it a star.
