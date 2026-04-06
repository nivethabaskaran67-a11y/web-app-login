# TuTox - School Magic Login UI

A responsive login page built with **Next.js**, **TypeScript**, and **Tailwind CSS** as part of the TuTox interview assignment.

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- TypeScript - Type safety
- Tailwind CSS - Styling
- shadcn/ui - UI components (Button, Input, Checkbox)

## Features

- Responsive two-panel login layout
- Mobile number and password validation
- Inline error messages using a centralized messages file
- "Keep me logged in" checkbox

## Project Structure

```
web-app/
├── app/
│   └── login/
│       └── page.tsx        # Login page with form and validation
├── components/
│   └── ui/                 # Reusable UI components (shadcn)
├── lib/
│   ├── messages.ts         # Centralized validation messages
│   └── utils.ts
└── public/
    └── ...                 # Logo and image assets
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) to view the login page.

## Validation Rules

- Mobile number: required, must be exactly 10 digits
- Password: required
