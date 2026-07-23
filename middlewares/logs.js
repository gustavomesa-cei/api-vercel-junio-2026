function logger(req, res, next) {
    const now = new Date();
    console.log(`${now.toISOString()} - ${req.ip} - ${req.method} ${req.url}`);

    // if(req.ip.split(':').pop() === '192.168.5.21') {
    //     return res.status(403).json({ message: 'Access denied for this IP address' });
    // }
    next();
}

module.exports = logger;