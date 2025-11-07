/**
 * Vercel Serverless Function: Pro Feature Gate
 * 
 * This function acts as a secure gateway for Pro features (e.g., AI Fill/Outpainting).
 * It implements rate limiting using Upstash Redis and securely proxies requests to
 * third-party AI APIs without exposing API keys to the client.
 * 
 * Security Features:
 * - API keys stored only in serverless function environment variables
 * - Rate limiting per IP address
 * - CORS protection
 * - No permanent storage of user images
 */

export default async function handler(req, res) {
  // Set CORS headers - restrict to your frontend domain in production
  const allowedOrigins = [
    'http://localhost:5173', // Vite dev server
    process.env.FRONTEND_URL, // Production URL from env
  ].filter(Boolean)

  const origin = req.headers.origin
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Access-Control-Max-Age', '86400')

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Get client IP address for rate limiting
    const clientIP = 
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.headers['x-real-ip'] ||
      req.connection?.remoteAddress ||
      'unknown'

    // Initialize Upstash Redis client
    const { Redis } = await import('@upstash/redis')
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })

    // Rate limiting configuration
    const RATE_LIMIT_KEY = `rate_limit:${clientIP}`
    const RATE_LIMIT_MAX_REQUESTS = 100 // Max requests per window
    const RATE_LIMIT_WINDOW = 86400 // 24 hours in seconds

    // Check current request count
    const currentCount = await redis.get(RATE_LIMIT_KEY)
    const count = currentCount ? parseInt(currentCount, 10) : 0

    if (count >= RATE_LIMIT_MAX_REQUESTS) {
      return res.status(429).json({
        error: 'High traffic detected. Please try again later or upgrade to Pro.',
        retryAfter: RATE_LIMIT_WINDOW,
      })
    }

    // Increment rate limit counter
    if (count === 0) {
      // First request in window - set expiration
      await redis.setex(RATE_LIMIT_KEY, RATE_LIMIT_WINDOW, '1')
    } else {
      await redis.incr(RATE_LIMIT_KEY)
    }

    // Parse request body
    const { imageData, prompt } = req.body

    if (!imageData) {
      return res.status(400).json({ error: 'Image data is required' })
    }

    // Convert base64 image data to buffer (process in memory, no permanent storage)
    const imageBuffer = Buffer.from(imageData, 'base64')

    // Validate image size (e.g., max 10MB)
    const MAX_IMAGE_SIZE = 10 * 1024 * 1024 // 10MB
    if (imageBuffer.length > MAX_IMAGE_SIZE) {
      return res.status(400).json({ error: 'Image size exceeds maximum limit (10MB)' })
    }

    // Placeholder: Call AI API (e.g., Stability AI, OpenAI DALL-E, etc.)
    // Replace this with your actual AI API integration
    const aiApiKey = process.env.AI_API_KEY
    if (!aiApiKey) {
      console.error('AI_API_KEY not configured')
      return res.status(500).json({ error: 'AI service not configured' })
    }

    // Example: Call AI API (replace with actual implementation)
    // This is a placeholder that demonstrates the pattern
    const aiResponse = await callAIApi(imageBuffer, prompt, aiApiKey)

    // Return the processed result
    return res.status(200).json({
      success: true,
      result: aiResponse,
      remainingRequests: RATE_LIMIT_MAX_REQUESTS - count - 1,
    })
  } catch (error) {
    console.error('Pro feature gate error:', error)
    return res.status(500).json({
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'development' ? error.message : undefined,
    })
  }
}

/**
 * Placeholder function for AI API call
 * Replace this with your actual AI API integration (e.g., Stability AI, OpenAI, etc.)
 */
async function callAIApi(imageBuffer, prompt, apiKey) {
  // Example implementation (replace with actual API call)
  // This is a placeholder that simulates an AI API call
  
  // For demonstration, return a mock response
  // In production, you would make an actual HTTP request to your AI provider
  
  // Example for Stability AI:
  // const formData = new FormData()
  // formData.append('image', imageBuffer, 'image.jpg')
  // formData.append('prompt', prompt || 'outpaint this image')
  // 
  // const response = await fetch('https://api.stability.ai/v1/image-to-image/outpaint', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${apiKey}`,
  //   },
  //   body: formData,
  // })
  // 
  // if (!response.ok) {
  //   throw new Error(`AI API error: ${response.statusText}`)
  // }
  // 
  // return await response.json()

  // Placeholder response
  return {
    message: 'AI processing completed (placeholder)',
    processedImage: 'data:image/png;base64,...', // Base64 encoded result
    timestamp: new Date().toISOString(),
  }
}

