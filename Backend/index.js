import express, { json } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import router from './router/item.route.js';
import { config } from 'dotenv';

// load .env file
config({ path: '.env' });

const app= express();

const port =process.env.PORT || 5000;

app.use(json());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control']
}));

app.use('/api',router);

(()=>{
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("MongoDb Connected");
        
    })
    .catch((e)=>{
        console.log("ERROR: ",e);
        
    })
})();
app.listen(port,()=>{
    console.log("Server Running at : ",port);
    
})