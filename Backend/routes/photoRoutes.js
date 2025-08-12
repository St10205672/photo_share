import express from 'express';

const router = express.Router();

//Add basic route
router.get('/upload',( req, res ) => {
    res.send('Welcome to Photoshare API USER UPLOAD ROUTE');
});

export default router;