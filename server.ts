import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createServer } from "http";
import { Server } from "socket.io";
import Razorpay from "razorpay";

let razorpay: Razorpay | null = null;

const getRazorpay = () => {
  if (!razorpay) {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;
    
    if (!key_id || !key_secret) {
      console.warn("RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET missing. Payments will fail.");
      return null;
    }
    
    razorpay = new Razorpay({ key_id, key_secret });
  }
  return razorpay;
};

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer);
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "GramSetu API is running" });
  });

  app.post("/api/payments/order", async (req, res) => {
    try {
      const { amount, currency = "INR", receipt } = req.body;
      const rzp = getRazorpay();
      
      if (!rzp) {
        return res.status(500).json({ error: "Razorpay keys not configured" });
      }

      const order = await rzp.orders.create({
        amount: amount * 100, // Amount in paise
        currency,
        receipt,
      });

      res.json(order);
    } catch (error) {
      console.error("Razorpay order error:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // Mock AI Grouping Logic
  app.post("/api/grouping/simulate", (req, res) => {
    const { requests } = req.body;
    // Simulate complex grouping logic
    setTimeout(() => {
        res.json({
            groupId: "grp_" + Math.random().toString(36).substr(2, 9),
            optimizedRoute: [
                { lat: 20.5937, lng: 78.9629, label: "Village A" },
                { lat: 20.6937, lng: 79.0629, label: "Village B" },
                { lat: 20.7937, lng: 79.1629, label: "Village C" }
            ],
            savings: {
                fuel: "35%",
                cost: "₹1,200",
                emissions: "15kg CO2"
            }
        });
    }, 1500);
  });

  // AI Voice Assistant Route
  app.post("/api/ai/voice-assistant", (req, res) => {
    const { messages } = req.body;
    const userMessage = messages?.[messages.length - 1]?.content || "";
    const query = userMessage.toLowerCase();

    let type = "general";
    let items: string[] = [];
    let text = "मैं ग्रामसेतु सहायक हूँ। आप मुझसे नौकरी या सरकारी योजनाओं के बारे में पूछ सकते हैं।";

    // Keyword detection
    const isJobQuery = /job|work|काम|नौकरी|रोजगार|driver|helper|mechanic|dairy|चालक|सहायक|मैकेनिक|डेयरी/.test(query);
    const isSchemeQuery = /scheme|योजना|पीएम|किसान|सहायता|बीमा|लोन|क्रेडिट|credit|subsidy|insurance/.test(query);

    if (isJobQuery) {
      type = "jobs";
      items = ["job-1", "job-2", "job-5"];
      text = "मुझे आपके लिए आपके क्षेत्र में कुछ उपयुक्त नौकरियां मिली हैं, जैसे कि ट्रैक्टर चालक (Tractor Driver) और डेयरी सहायक (Dairy Helper)। क्या आप इनके लिए आवेदन करना चाहेंगे?";
    } else if (isSchemeQuery) {
      type = "schemes";
      items = ["scheme_1", "scheme_2", "scheme_3"];
      text = "मुझे आपके लिए कुछ महत्वपूर्ण सरकारी योजनाएं मिली हैं, जैसे पीएम-किसान योजना और फसल बीमा योजना। आप इनके लाभ और पात्रता यहाँ देख सकते हैं।";
    }

    res.json({ type, items, text });
  });

  // Real-time events with Socket.io
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);
    
    socket.on("request_service", (data) => {
      // Broadcast to nearby providers (simulated)
      io.emit("new_request", { ...data, id: Date.now(), status: "pending" });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`GramSetu server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(console.error);
