# 🎯 Zero-Cost Image Compressor

A production-grade, high-performance image compression application with zero initial cost. Features client-side compression, animated UX, and a secure serverless Pro feature paywall.

## ✨ Features

- **Client-Side Compression**: All basic compression happens in the browser using Web Workers
- **Real-Time Preview**: Instant comparison of original vs compressed images
- **Adjustable Quality**: Dynamic quality slider (10-100%) with real-time compression
- **Animated UX**: Beautiful, modern interface with Tailwind CSS animations
- **Pro Feature Gate**: Secure serverless function with rate limiting for premium features
- **Zero Server Costs**: Free tier operates entirely client-side

## 🛠️ Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Compression**: browser-image-compression
- **Hosting**: Vercel (static + serverless functions)
- **Rate Limiting**: Upstash Redis (REST API)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd zero-cost-image-compressor
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your credentials:
- `UPSTASH_REDIS_REST_URL`: Get from [Upstash Console](https://console.upstash.com/)
- `UPSTASH_REDIS_REST_TOKEN`: Get from [Upstash Console](https://console.upstash.com/)
- `AI_API_KEY`: Your AI API key (e.g., Stability AI)
- `FRONTEND_URL`: Your production domain (for CORS)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📦 Building for Production

```bash
npm run build
```

The `dist` folder will contain the production-ready static files.

## 🔒 Security Features

- **API Key Protection**: All sensitive keys stored only in serverless functions
- **CORS Protection**: Strict CORS policy restricting requests to your domain
- **Rate Limiting**: IP-based rate limiting using Upstash Redis
- **No Permanent Storage**: Images processed in memory, never stored permanently
- **Client-Side Processing**: Free tier operates entirely in the browser

## 📁 Project Structure

```
.
├── api/
│   └── pro-feature-gate.js    # Vercel serverless function
├── src/
│   ├── components/
│   │   └── Compressor.jsx     # Main compression component
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind imports
├── .env.local.example          # Environment variables template
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Usage

1. **Drag & Drop**: Drop an image onto the upload area or click to browse
2. **Adjust Quality**: Use the slider to set compression quality (10-100%)
3. **Compare**: View side-by-side comparison of original and compressed images
4. **Download**: Download the compressed image with one click

## 🔧 Pro Feature Integration

The `api/pro-feature-gate.js` function handles Pro features securely:

- Rate limits requests per IP (100 requests per 24 hours)
- Processes images in memory (no permanent storage)
- Proxies requests to AI APIs without exposing keys
- Returns HTTP 429 when rate limit is exceeded

To integrate your AI API, replace the `callAIApi` function in `api/pro-feature-gate.js` with your actual API implementation.

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST API URL | Yes (for Pro features) |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST API token | Yes (for Pro features) |
| `AI_API_KEY` | Your AI API key | Yes (for Pro features) |
| `FRONTEND_URL` | Production frontend URL | Yes (for CORS) |
| `NODE_ENV` | Environment (development/production) | Optional |

## 🚢 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The serverless function at `api/pro-feature-gate.js` will automatically be deployed as a Vercel Serverless Function.

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

