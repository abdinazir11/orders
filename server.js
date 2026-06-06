const http = require("http");

const server = http.createServer((req, res) => {
  
  // Only handle POST /orders
  if (req.method === "POST" && req.url === "/orders") {
    
    let body = "";

    // Collect incoming data chunks
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    // Once all data is received
    req.on("end", () => {
      const { cart } = JSON.parse(body);

      // Build the response object from the cart
      const order = {
        id: crypto.randomUUID(),
        orderTime: new Date().toISOString(),
        totalCostCents: 5800, // calculate based on your products
        products: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          estimatedDeliveryTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() // +3 days
        }))
      };

      // Send response
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(order));
    });

  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});