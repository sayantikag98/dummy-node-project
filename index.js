import e from 'express';
import express from 'express';
const app = express();
const PORT = 3000;
app.get("/", (req, res) => {
    res.json({
        message: "Hello World",
        status: "success"
    })
})

app.listen(PORT, (err) => {
    if(err){
        console.error("Error starting server:", err);
    }
    else{
        console.log(`Server is running on http://localhost:${PORT}`);
    }
})

export default app;