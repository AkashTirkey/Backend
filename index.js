var http = require("http");
const PORT = 8089;
const server = http.createServer((req,res)=>{
  res.write("Hello from the server");
  res.end("Request Received");
});

server.listen(PORT, (req,res)=>{
  console.log(`Node Server is running on ${PORT}`);
})

// //create a server object:
// http
//   .createServer(function (req, res) {
//     res.write("Hello from CodeSandbox!"); //write a response to the client
//     res.end(); //end the response
//   })
//   .listen(8080); //the server object listens on port 8080
