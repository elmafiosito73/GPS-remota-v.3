const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/api/ubicacion', async (req, res) => {
    try {
        const clientIp = req.headers['x-forwarded-for'] ? req.headers['x-forwarded-for'].split(',')[0].trim() : req.socket.remoteAddress;
        
        const response = await fetch(`https://ipapi.co/${clientIp}/json/`);
        const data = await response.json();

        res.json({
            ip: clientIp,
            ciudad: data.city || 'Desconocida',
            region: data.region || 'Desconocida',
            pais: data.country_name || 'Desconocido',
            org: data.org || 'Desconocida',
            es_vpn_o_datacenter: data.asn ? data.asn.includes('hosting') || data.asn.includes('cloud') : false
        });
    } catch (error) {
        res.status(500).json({ error: "No se pudo obtener la IP" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});