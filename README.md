# Flows - Visual Workflow Builder

A modern visual workflow automation builder built with Next.js 15, React Flow, TypeScript, and TailwindCSS. Create complex automation workflows using a drag-and-drop interface with support for notifications, messaging, branching logic, and more.

## Features

### Visual Flow Builder
- **Drag & Drop Interface**: Intuitive canvas for building workflows
- **Real-time Connections**: Connect nodes with animated edges
- **MiniMap**: Navigate large workflows easily
- **Node Configuration**: Click on any node to configure its settings

### Available Node Types

#### Messaging Nodes
- **Push Notification**: Send push notifications to users
- **Email**: Send email messages via configured providers
- **Twilio SMS**: Send SMS messages via Twilio

#### Action Nodes
- **Update Action**: Update records or trigger actions
- **Send/Receive Data**: API integrations and data transfers

#### Flow Control Nodes
- **Time Delay**: Add delays between workflow steps
- **True/False Branch**: Conditional branching based on criteria
- **Multi-Split Branch**: Multiple conditional paths
- **Random Cohort Branch**: A/B testing and random distribution
- **Exit**: End workflow execution

### Workflow Features
- Save workflows to local storage
- Run/execute workflow configurations
- Delete nodes with keyboard shortcuts (Delete key)
- Real-time node and connection counter

## Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **React Flow** - Node-based flow builder
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Shadcn/UI** - Component library
- **Lucide React** - Icons

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/testinggtet-blip/Flows.git
cd Flows
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Add Nodes**: Drag nodes from the left sidebar onto the canvas
2. **Connect Nodes**: Click and drag from a node's handle to another node
3. **Configure Nodes**: Click on any node to open the configuration panel
4. **Save Workflow**: Click the Save button to persist your workflow
5. **Run Workflow**: Click Run Flow to execute the workflow

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main flow builder page
│   └── globals.css           # Global styles
├── components/
│   ├── flows/
│   │   ├── flow-builder.tsx  # Main flow builder component
│   │   ├── nodes-sidebar.tsx # Draggable node library
│   │   ├── node-config-panel.tsx # Node configuration panel
│   │   ├── flow-toolbar.tsx  # Toolbar component
│   │   └── nodes/            # Individual node components
│   │       ├── push-notification-node.tsx
│   │       ├── email-node.tsx
│   │       ├── twilio-sms-node.tsx
│   │       ├── update-action-node.tsx
│   │       ├── send-receive-data-node.tsx
│   │       ├── time-delay-node.tsx
│   │       ├── true-false-branch-node.tsx
│   │       ├── multi-split-branch-node.tsx
│   │       ├── random-cohort-branch-node.tsx
│   │       └── exit-node.tsx
│   └── ui/                   # Shadcn UI components
└── lib/
    └── utils.ts              # Utility functions
```

## License

This project is open source and available under the MIT License.

---

Built with Next.js and React Flow
