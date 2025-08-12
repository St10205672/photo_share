import express from 'express';

const router = express.Router();

//Add basic route
router.get('/create',( req, res ) => {
    res.send('Welcome to Photoshare API USER CREATE ROUTE');
});

export default router;