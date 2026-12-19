collaborative-code-editor/
│
├── client/                         # React Frontend
│   ├── public/
│   │   ├── favicon.ico
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   └── styles/
│   │   │
│   │   ├── components/
│   │   │   ├── Editor/
│   │   │   │   ├── CodeEditor.jsx
│   │   │   │   ├── EditorToolbar.jsx
│   │   │   │   └── EditorSettings.jsx
│   │   │   │
│   │   │   ├── Collaboration/
│   │   │   │   ├── CollaboratorList.jsx
│   │   │   │   ├── UserCursor.jsx
│   │   │   │   └── PresenceIndicator.jsx
│   │   │   │
│   │   │   ├── Chat/
│   │   │   │   ├── ChatPanel.jsx
│   │   │   │   └── ChatMessage.jsx
│   │   │   │
│   │   │   ├── FileExplorer/
│   │   │   │   ├── FileTree.jsx
│   │   │   │   └── FileItem.jsx
│   │   │   │
│   │   │   └── Common/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       └── Loader.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Workspace.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useCollaboration.js
│   │   │   └── useYjs.js
│   │   │
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CollaborationContext.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── socket.js
│   │   │   └── collaboration.js
│   │   │
│   │   ├── utils/
│   │   │   ├── editorConfig.js
│   │   │   └── formatDate.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Node.js Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── environment.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── projectController.js
│   │   │   ├── roomController.js
│   │   │   └── chatController.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Project.js
│   │   │   ├── Room.js
│   │   │   ├── Message.js
│   │   │   └── Version.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── roomRoutes.js
│   │   │   └── chatRoutes.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   └── roomAccessMiddleware.js
│   │   │
│   │   ├── sockets/
│   │   │   ├── socketServer.js
│   │   │   ├── roomHandlers.js
│   │   │   └── chatHandlers.js
│   │   │
│   │   ├── collaboration/
│   │   │   ├── yjsServer.js
│   │   │   ├── documentManager.js
│   │   │   ├── persistence.js
│   │   │   └── awareness.js
│   │   │
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── projectService.js
│   │   │   └── versionService.js
│   │   │
│   │   ├── utils/
│   │   │   ├── generateRoomId.js
│   │   │   └── logger.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── shared/                         # Shared types and constants
│   ├── constants/
│   │   └── events.js
│   └── types/
│       └── collaboration.js
│
├── docs/                           # Project Documentation
│   ├── system-architecture.md
│   ├── database-design.md
│   ├── api-documentation.md
│   └── testing-documentation.md
│
├── .gitignore
├── package.json
└── README.md