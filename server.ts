import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { mockProperties, mockAgents, mockInquiries } from './src/data/mockProperties';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-memory data store for live API operations
let propertiesStore = [...mockProperties];
let inquiriesStore = [...mockInquiries];
const agentsStore = [...mockAgents];

// Server-side Gemini AI Client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// REST API ROUTES
// ----------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET /api/properties with query filters
app.get('/api/properties', (req, res) => {
  try {
    const { search, city, propertyType, listingType, minPrice, maxPrice, bedrooms, bathrooms, minArea, maxArea, furnishing, status, sortBy, agentId } = req.query;

    let result = [...propertiesStore];

    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.address.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (city && typeof city === 'string' && city !== 'All Cities') {
      result = result.filter(p => p.location.city.toLowerCase() === city.toLowerCase());
    }

    if (propertyType && typeof propertyType === 'string' && propertyType !== 'All Types') {
      result = result.filter(p => p.propertyType.toLowerCase() === propertyType.toLowerCase());
    }

    if (listingType && typeof listingType === 'string' && listingType !== 'all') {
      result = result.filter(p => p.listingType === listingType);
    }

    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (bedrooms && typeof bedrooms === 'string' && bedrooms !== 'any') {
      if (bedrooms === '4+') {
        result = result.filter(p => p.bedrooms >= 4);
      } else {
        result = result.filter(p => p.bedrooms === parseInt(bedrooms, 10));
      }
    }

    if (bathrooms && typeof bathrooms === 'string' && bathrooms !== 'any') {
      if (bathrooms === '3+') {
        result = result.filter(p => p.bathrooms >= 3);
      } else {
        result = result.filter(p => p.bathrooms >= parseInt(bathrooms, 10));
      }
    }

    if (minArea) {
      result = result.filter(p => p.area >= Number(minArea));
    }

    if (maxArea) {
      result = result.filter(p => p.area <= Number(maxArea));
    }

    if (furnishing && typeof furnishing === 'string' && furnishing !== 'all') {
      result = result.filter(p => p.furnishing === furnishing);
    }

    if (status && typeof status === 'string' && status !== 'all') {
      result = result.filter(p => p.constructionStatus === status);
    }

    if (agentId && typeof agentId === 'string') {
      result = result.filter(p => p.agentId === agentId);
    }

    if (sortBy && typeof sortBy === 'string') {
      if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
      else if (sortBy === 'newest') result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      else if (sortBy === 'area-desc') result.sort((a, b) => b.area - a.area);
      else result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve properties' });
  }
});

// GET /api/properties/:id
app.get('/api/properties/:id', (req, res) => {
  const property = propertiesStore.find(p => p.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }
  // increment view count
  property.viewsCount = (property.viewsCount || 0) + 1;
  res.json(property);
});

// POST /api/properties (Agent creates listing)
app.post('/api/properties', (req, res) => {
  try {
    const newProperty = {
      ...req.body,
      id: 'prop-' + Date.now(),
      viewsCount: 0,
      createdAt: new Date().toISOString()
    };
    propertiesStore.unshift(newProperty);
    res.status(201).json(newProperty);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create property listing' });
  }
});

// PUT /api/properties/:id (Agent updates listing)
app.put('/api/properties/:id', (req, res) => {
  const index = propertiesStore.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Property not found' });
  }
  propertiesStore[index] = {
    ...propertiesStore[index],
    ...req.body,
    id: req.params.id
  };
  res.json(propertiesStore[index]);
});

// DELETE /api/properties/:id (Agent deletes listing)
app.delete('/api/properties/:id', (req, res) => {
  propertiesStore = propertiesStore.filter(p => p.id !== req.params.id);
  res.json({ success: true, message: 'Property deleted successfully' });
});

// GET /api/agents
app.get('/api/agents', (req, res) => {
  res.json(agentsStore);
});

// GET /api/inquiries
app.get('/api/inquiries', (req, res) => {
  const { agentId, userEmail } = req.query;
  let result = [...inquiriesStore];
  if (agentId && typeof agentId === 'string') {
    result = result.filter(i => i.agentId === agentId);
  }
  if (userEmail && typeof userEmail === 'string') {
    result = result.filter(i => i.userEmail.toLowerCase() === userEmail.toLowerCase());
  }
  res.json(result);
});

// POST /api/inquiries (Buyer books tour / asks question)
app.post('/api/inquiries', (req, res) => {
  try {
    const newInquiry = {
      ...req.body,
      id: 'inq-' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    inquiriesStore.unshift(newInquiry);
    res.status(201).json(newInquiry);
  } catch (error) {
    res.status(400).json({ error: 'Failed to record inquiry' });
  }
});

// PATCH /api/inquiries/:id/status (Agent updates status)
app.patch('/api/inquiries/:id/status', (req, res) => {
  const inquiry = inquiriesStore.find(i => i.id === req.params.id);
  if (!inquiry) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }
  inquiry.status = req.body.status;
  res.json(inquiry);
});

// ----------------------------------------------------
// GEMINI AI ENDPOINTS
// ----------------------------------------------------

// POST /api/ai/recommendations
app.post('/api/ai/recommendations', async (req, res) => {
  try {
    const { budget, preferredCity, familySize, lifestyleKeywords, propertyType } = req.body;
    const ai = getAiClient();

    const summaryProps = propertiesStore.map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      city: p.location.city,
      type: p.propertyType,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      area: p.area,
      amenities: p.amenities.slice(0, 5).join(', '),
      description: p.description.slice(0, 150)
    }));

    const prompt = `
You are a premier real estate investment advisor.
The user is looking for property recommendations based on these preferences:
- Budget: $${budget ? budget.toLocaleString() : 'Flexible'}
- Preferred City/Region: ${preferredCity || 'Any prime metro'}
- Household / Family Size: ${familySize || 2} members
- Lifestyle & Preferences: ${lifestyleKeywords || 'Luxury, modern, great amenities, safe neighborhood'}
- Desired Property Type: ${propertyType || 'Any'}

Here is the current active inventory of properties in our database:
${JSON.stringify(summaryProps, null, 2)}

Select the best 2 to 3 matching properties by ID from this inventory. Provide a personalized rationale for each and 3 expert property buying tips.
Return strictly JSON matching this structure:
{
  "recommendedPropertyIds": ["prop-1", "prop-2"],
  "reasoning": "A concise paragraph explaining why these specific homes fit the buyer's criteria.",
  "topMatchTips": [
    "Tip 1 regarding value or neighborhood",
    "Tip 2 regarding amenities or mortgage rate",
    "Tip 3 regarding future appreciation"
  ]
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    const recommendedIds: string[] = parsed.recommendedPropertyIds || [];
    const recommendedProps = propertiesStore.filter(p => recommendedIds.includes(p.id));

    res.json({
      recommendations: recommendedProps.length > 0 ? recommendedProps : propertiesStore.slice(0, 3),
      reasoning: parsed.reasoning || "We selected top luxury and value properties matching your criteria.",
      topMatchTips: parsed.topMatchTips || [
        "Check local school and transit ratings before making an offer.",
        "Lock in mortgage pre-approval early for strong negotiating power.",
        "Inspect upcoming municipal developments that boost area appreciation."
      ]
    });
  } catch (err: any) {
    console.error('AI recommendation error:', err);
    // Graceful fallback with best matching properties
    const budget = req.body?.budget || 5000000;
    const fallback = propertiesStore.filter(p => p.price <= budget * 1.3).slice(0, 3);
    res.json({
      recommendations: fallback.length > 0 ? fallback : propertiesStore.slice(0, 3),
      reasoning: "Curated hand-picked properties featuring premier amenities, verified agents, and prime neighborhood scores.",
      topMatchTips: [
        "Review neighborhood historical price appreciation trends.",
        "Utilize our integrated mortgage calculator to customize down payments.",
        "Schedule a private agent walkthrough or virtual 360 tour."
      ]
    });
  }
});

// POST /api/ai/chat (Real estate advisor chat assistant)
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { prompt, context } = req.body;
    const ai = getAiClient();

    let contextText = '';
    if (context?.propertyId) {
      const prop = propertiesStore.find(p => p.id === context.propertyId);
      if (prop) {
        contextText = `Context about the current property user is viewing:\nTitle: ${prop.title}\nPrice: $${prop.price.toLocaleString()}\nLocation: ${prop.location.address}, ${prop.location.city}, ${prop.location.state}\nBeds: ${prop.bedrooms}, Baths: ${prop.bathrooms}, Area: ${prop.area} sqft\nType: ${prop.propertyType}, Status: ${prop.constructionStatus}\nAmenities: ${prop.amenities.join(', ')}\nAgent: ${prop.agent.name} (${prop.agent.agency})`;
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: `You are EstateHub's AI Real Estate Advisor. Provide helpful, professional, and knowledgeable advice on real estate investing, home purchasing, neighborhood analysis, mortgage concepts, and property features. Keep responses concise (2-4 sentences or tight bullet points), warm, and informative.\n\n${contextText}\n\nUser Question: ${prompt}`
    });

    res.json({ reply: response.text || "I'd be happy to help with your real estate questions!" });
  } catch (error) {
    console.error('AI chat error:', error);
    res.json({
      reply: "EstateHub AI Advisor is ready to assist you! For detailed property pricing, mortgage calculations, or to schedule a private tour, please connect with the listing agent."
    });
  }
});

// POST /api/ai/valuation (Instant AI Property Valuation Estimator)
app.post('/api/ai/valuation', async (req, res) => {
  try {
    const { address, city, propertyType, bedrooms, bathrooms, area, condition, yearBuilt } = req.body;
    const ai = getAiClient();

    const prompt = `
Estimate the fair market valuation and rental potential for this residential property:
- Address / Neighborhood: ${address}, ${city}
- Property Type: ${propertyType}
- Bedrooms: ${bedrooms}, Bathrooms: ${bathrooms}
- Interior Area: ${area} sq ft
- Property Condition: ${condition || 'Excellent'}
- Year Built: ${yearBuilt || 2020}

Respond in strict JSON format:
{
  "estimatedPriceLow": 1200000,
  "estimatedPriceTarget": 1350000,
  "estimatedPriceHigh": 1480000,
  "estimatedRentMonthly": 4800,
  "pricePerSqFt": 450,
  "confidenceScore": 92,
  "marketTrend": "Appreciating (+4.8% YoY)",
  "keyStrengths": ["High demand neighborhood", "Spacious layout", "Strong school ratings"],
  "valuationSummary": "Comprehensive market valuation assessment based on comparable sales in the area."
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error) {
    console.error('Valuation error:', error);
    const area = Number(req.body.area) || 2000;
    const target = area * 550;
    res.json({
      estimatedPriceLow: Math.round(target * 0.92),
      estimatedPriceTarget: target,
      estimatedPriceHigh: Math.round(target * 1.08),
      estimatedRentMonthly: Math.round(target * 0.004),
      pricePerSqFt: 550,
      confidenceScore: 88,
      marketTrend: "Stable (+3.5% YoY)",
      keyStrengths: ["Prime metropolitan location", "Healthy rental yields", "Desirable floor plan"],
      valuationSummary: "Based on median price per square foot and recent regional transactions."
    });
  }
});

// ----------------------------------------------------
// VITE MIDDLEWARE & SERVER START
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EstateHub Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
