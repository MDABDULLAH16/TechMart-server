const express = require("express");
const app = express();
const cors = require("cors");

require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");
const uri = process.env.DB_URL;
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
 

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Serve the main page
app.get('/', (req, res) => {
   res.send('welcome to TechMart');
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
      // await client.connect();
      //db
      const techMartDb = client.db("TechMartDB");
      const productsCollection = techMartDb.collection('products');

      // API Routes
      app.get('/products', async (req, res) => {
          try {
              const products = await productsCollection.find().toArray();
              res.json(products);
          } catch (error) {
              res.status(500).json({ error: error.message });
          }
      });

      app.post('/products', async (req, res) => {
          try {
              const product = req.body;
              // Add timestamp
              product.createdAt = new Date();
              const result = await productsCollection.insertOne(product);
              res.json(result);
          } catch (error) {
              res.status(500).json({ error: error.message });
          }
      });

      

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log("✅ Successfully connected to MongoDB!");
     
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
}

app.listen(port, () => {
      console.log(`TechMart Server running on http://localhost:${port}`);
       
});

run().catch(console.dir);
