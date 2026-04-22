# Experiment 10: Real-Time WebSocket Chat Application

## 1. Project Overview

This experiment is a **real-time chat application** built using a **React frontend** and a **Spring Boot backend**.  
It demonstrates how two or more users can exchange messages instantly without refreshing the page.

The project goes beyond plain text chat. It also allows users to:

- send **text messages**
- upload and send **images**
- record and send **voice messages**
- receive updates in **real time** using **WebSockets**

In simple words, this project behaves like a small live chat room where every connected user can see new messages immediately.

---

## 2. What This Experiment Teaches

This experiment helps in understanding:

| Topic | What it means in this project |
|---|---|
| WebSocket communication | Users receive messages instantly without manually refreshing the page |
| STOMP messaging | A structured messaging protocol used on top of WebSockets |
| React frontend | Builds the chat interface seen by the user |
| Spring Boot backend | Handles messaging, file uploads, and WebSocket connections |
| File upload handling | Images and recorded audio are uploaded to the server |
| Static file serving | Uploaded files are made accessible through URLs |
| Full-stack integration | Frontend and backend work together as one complete system |

---

## 3. Project Goal

The goal of this experiment is to build a **full-stack real-time communication system** where:

- the frontend collects user input
- the backend receives and broadcasts messages
- files are uploaded and stored
- all connected users see updates instantly

This makes the experiment a practical demonstration of how modern live chat systems work.

---

## 4. Problem Statement

Traditional web pages usually require refreshing to see new data.  
This project solves that problem by using **WebSockets**, which create a live connection between the client and the server.

Because of that:

- messages appear instantly
- multiple users can interact in the same room
- media such as images and voice notes can be shared in a more interactive way

---

## 5. Main Features

| Feature | Description |
|---|---|
| Real-time text chat | Sends and receives text messages instantly |
| Username entry | Each message is tagged with the sender's name |
| Image sharing | Users can upload and send image files |
| Voice message support | Users can record audio using their microphone and send it |
| Live message feed | All connected users receive updates in the chat window |
| Uploaded file access | Uploaded images and audio are served through backend URLs |
| Browser-based UI | Works through a modern web browser |
| Responsive interface | Chat layout adjusts for desktop and mobile screens |

---

## 6. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Builds the user interface |
| Vite | Runs and builds the React application |
| SockJS | Creates a browser-friendly WebSocket connection |
| STOMP JS | Sends and receives structured messages over WebSocket |
| CSS | Styles the chat interface |

### Backend

| Technology | Purpose |
|---|---|
| Spring Boot | Backend application framework |
| Spring Web MVC | REST support and file upload handling |
| Spring WebSocket | Real-time WebSocket communication |
| STOMP Broker | Broadcasts chat messages to subscribers |
| Java | Backend programming language |
| Maven | Dependency management and project build tool |
| IntelliJ IDEA | IDE used to develop and run the backend project |


---

## 7. Folder Structure

```text
EXPERIMENT_10/
|
|-- demoWebsocket/
|   |-- demoWebsocket/
|   |   |-- src/main/java/com/aml2B/demoWebsocket/
|   |   |   |-- Config/
|   |   |   |-- Controller/
|   |   |   |-- Model/
|   |   |-- src/main/resources/
|   |   |-- pom.xml
|   |
|   |-- uploads/
|
|-- Web_socket/
|   |-- src/
|   |   |-- components/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |-- package.json
|
|-- README.md
```

---

## 8. How the System Works

### Simple Explanation

1. A user opens the frontend chat page.
2. The frontend connects to the backend using WebSocket.
3. The user enters a name and sends a message.
4. The backend receives the message and broadcasts it to all connected users.
5. Every connected client instantly receives and displays that message.
6. If the user sends an image or voice note, the file is first uploaded to the backend.
7. The backend returns a file URL.
8. That URL is then sent as part of the chat message and displayed to all users.

### Data Flow Summary

| Step | Action |
|---|---|
| 1 | Frontend connects to `http://localhost:8080/ws` |
| 2 | User sends a message to `/app/chat` |
| 3 | Backend processes the message |
| 4 | Backend broadcasts the message to `/topic/messages` |
| 5 | All subscribed clients receive and display it |
| 6 | Media files are uploaded to `/upload` |
| 7 | Uploaded files are served from `/uploads/...` |

---

## 9. Frontend Explanation

The frontend is built with **React** and provides the visual chat interface.

### Frontend Responsibilities

| Component / File | Purpose |
|---|---|
| `App.jsx` | Displays the main page layout and heading |
| `Chat.jsx` | Handles WebSocket connection, username, message sending, and file upload |
| `MessageList.jsx` | Displays text, image, and audio messages |
| `MessageInput.jsx` | Lets the user type messages, choose images, and record audio |
| `App.css` | Styles the chat card, messages, buttons, and responsive layout |
| `index.css` | Applies global theme and page styling |

### Frontend Highlights

- Connects to the backend using **SockJS + STOMP**
- Subscribes to the broadcast topic for live updates
- Allows sending text messages
- Allows sending image files
- Allows sending voice recordings
- Uses the browser microphone through `MediaRecorder`
- Shows images directly inside the chat
- Plays voice notes using the browser audio player

---

## 10. Backend Explanation

The backend is built with **Spring Boot** and acts as the communication engine of the application.

### Backend Responsibilities

| File | Purpose |
|---|---|
| `DemoWebsocketApplication.java` | Starts the Spring Boot application |
| `WebSocketConfig.java` | Configures WebSocket, STOMP broker, endpoint, and uploaded file access |
| `ChatController.java` | Receives chat messages and broadcasts them |
| `FileUploadController.java` | Accepts uploaded files and returns public file URLs |
| `Message.java` | Represents the structure of a message object |

### Backend Highlights

- Creates a WebSocket endpoint at `/ws`
- Uses STOMP destination `/app/chat` for incoming messages
- Broadcasts chat messages to `/topic/messages`
- Handles file upload via `/upload`
- Stores uploaded files inside an `uploads` folder
- Serves uploaded files through `/uploads/...`
- Supports large message transport settings for media sharing

---

## 11. Message Model

The application uses a simple message object to represent all types of chat communication.

| Field | Type | Purpose |
|---|---|---|
| `sender` | String | Name of the user who sent the message |
| `content` | String | Message text or label such as "Sent an image" |
| `type` | String | Indicates whether the message is `TEXT`, `IMAGE`, or `AUDIO` |
| `fileUrl` | String | URL of the uploaded image or audio file |

### Supported Message Types

| Type | Meaning |
|---|---|
| `TEXT` | Normal chat message |
| `IMAGE` | Message containing an uploaded image |
| `AUDIO` | Message containing a recorded voice note |

---

## 12. API and WebSocket Endpoints

### REST Endpoint

| Endpoint | Method | Purpose |
|---|---|---|
| `/upload` | `POST` | Uploads an image or audio file and returns its URL |

### WebSocket / STOMP Endpoints

| Endpoint | Type | Purpose |
|---|---|---|
| `/ws` | WebSocket endpoint | Main connection point for clients |
| `/app/chat` | STOMP destination | Clients send messages here |
| `/topic/messages` | STOMP topic | Clients subscribe here to receive live messages |

### Static File Access

| Path | Purpose |
|---|---|
| `/uploads/{filename}` | Access uploaded image and audio files |

---

## 13. User Interface Summary

The frontend has a modern chat layout with:

- a title section describing the experiment
- a live connection card
- a username input field
- a message display area
- a message input field
- a send button
- an image upload button
- a voice recording button

This creates a friendly interface that feels closer to a real messaging app than a basic lab demo.

---

## 14. Screenshots

![alt text](image.png)

![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image-3.png)
### 15.2 Run the Backend

Go to the backend project folder:

```bash
cd demoWebsocket/demoWebsocket
```

Then run:

```bash
./mvnw spring-boot:run
```

For Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will start on:

```text
http://localhost:8080
```

### 15.2.1 Run the Backend Using IntelliJ IDEA

The backend part of this experiment was developed in **IntelliJ IDEA**, so you can also run it directly from there.

| Step | What to do in IntelliJ IDEA |
|---|---|
| 1 | Open IntelliJ IDEA |
| 2 | Select **Open** and choose the folder `demoWebsocket/demoWebsocket` |
| 3 | Wait for Maven dependencies to load |
| 4 | Open `DemoWebsocketApplication.java` |
| 5 | Click the **Run** button beside the main method |
| 6 | Confirm the application starts successfully on port `8080` |

If needed, IntelliJ IDEA may ask you to:

- trust the project
- download project dependencies
- configure the correct JDK version

Once started successfully, the backend will be available at:

```text
http://localhost:8080
```

So the order should be:

- `### 15.2 Run the Backend`
- backend terminal commands
- `http://localhost:8080`
- `### 15.2.1 Run the Backend Using IntelliJ IDEA`
- then `### 15.3 Run the Frontend`

### 15.3 Run the Frontend

Go to the frontend folder:

```bash
cd Web_socket
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend will usually run on:

```text
http://localhost:5173
```

---

## 16. How to Use the Application

1. Start the backend server.
2. Start the frontend server.
3. Open the frontend in your browser.
4. Enter your name.
5. Type a message and click **Send**.
6. To share an image, click the image button and choose a file.
7. To send a voice note, click the microphone button to start recording.
8. Click the same button again to stop and send the recording.
9. Open the app in another browser tab or another system to test live chat behavior.

---

## 17. Example Working Scenario

| User Action | System Response |
|---|---|
| User enters a name | Chat becomes ready for sending messages |
| User sends text | All connected users instantly see the text |
| User uploads an image | Backend stores the image and all users see it in chat |
| User records audio | Backend stores the recording and all users can play it |
| New user joins | They can participate in future messages in real time |

---

## 18. Key Concepts Demonstrated

| Concept | Explanation |
|---|---|
| Full-stack application | Combines frontend and backend in one working system |
| Real-time updates | Data appears immediately without page refresh |
| Publish-subscribe model | One message is broadcast to many connected users |
| Media transfer | Images and voice notes are uploaded and shared |
| Browser APIs | Uses microphone recording through the browser |
| Client-server communication | Frontend and backend exchange data continuously |

---

## 19. Strengths of This Project

- Easy to understand and demonstrate
- Shows a practical use of WebSockets
- Includes more than basic text messaging
- Uses a clean separation between frontend and backend
- Good experiment for learning real-time communication
- Suitable for classroom demos, viva explanation, and portfolio presentation

---

## 20. Current Limitations

This experiment works well as a learning project, but it also has some limitations:

| Limitation | Explanation |
|---|---|
| No database | Messages are not permanently stored |
| No login/authentication | Anyone can join with any name |
| Single shared chat room | There are no separate rooms or private chats |
| Localhost-based URLs | File URLs are currently tied to local development |
| Basic validation | File type and security checks are minimal |
| No message history recovery | Refreshing or reopening does not restore previous chat messages |

---

## 21. Possible Future Improvements

| Improvement | Benefit |
|---|---|
| Add database storage | Save chat history permanently |
| Add authentication | Identify real users securely |
| Add chat rooms | Support topic-based or private conversations |
| Add timestamps | Show exactly when each message was sent |
| Add message status | Show sent/delivered/read indicators |
| Improve file validation | Make uploads safer and more controlled |
| Deploy online | Allow access from different devices over the internet |
| Add user presence | Show who is online |

---

## 22. Conclusion

This experiment is a strong example of a **real-time full-stack web application**.  
It combines:

- **React** for the user interface
- **Spring Boot** for backend processing
- **WebSockets with STOMP** for instant communication
- **file upload support** for images and voice notes

For a non-technical person, this project can be understood as a **mini live chat platform** where people can communicate instantly and also share media.

For a technical learner, this experiment clearly demonstrates how modern real-time communication systems are built using frontend-backend integration.

---

## 23. Quick Summary

| Item | Details |
|---|---|
| Experiment Name | Real-Time WebSocket Chat Application |
| Frontend | React + Vite |
| Backend | Spring Boot |
| Communication | WebSocket + STOMP + SockJS |
| Media Support | Image upload and voice recording |
| Main Learning Outcome | Building a full-stack real-time chat system |
