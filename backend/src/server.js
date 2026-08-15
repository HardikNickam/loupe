import { buildApp } from "./app.js";

const server = buildApp().listen(4000,()=>{ console.log("Server is running on port 4000") });

// Greacefullshutdown
const shutdown =(signal)=>{
    console.log(`Recieved ${signal}, shutting down gracefully`);
    server.close(()=>{
        process.exit(0);
    })
    setTimeout(() => process.exit(1), 10_000).unref();
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);