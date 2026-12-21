document.getElementById('year').textContent = new Date().getFullYear();

const SUPABASE_URL = 'https://stcocobrfjwkzuhthbce.supabase.co';
const SUPABASE_KEY = 'sb_publishable_13McMb1NINQkuC_jFCMIWg_Xj8NzPi8';

document.getElementById('form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const certNo = document.getElementById('cert').value.trim();
    const result = document.getElementById('result');

    result.textContent = 'Searching...';

    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/rpc/verify_velab_certificate`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SUPABASE_KEY,
                    'Authorization': `Bearer ${SUPABASE_KEY}`
                },
                body: JSON.stringify({ cert_no: certNo })
            }
        );

        if (!response.ok) throw new Error('Search failed');

        const data = await response.json();
        result.replaceChildren();

        if (!data) {
            result.textContent = 'No published certificate found.';
            return;
        }

        const heading = document.createElement('h3');
        heading.textContent = 'VELAB Certificate Record';

        const details = document.createElement('p');
        details.textContent = [
            `Certificate: ${data.certificate_number || ''}`,
            `Gemstone: ${data.gemstone || ''}`,
            `Weight: ${data.weight_carat || ''} carat`,
            `Shape & Cut: ${data.shape_cut || ''}`,
            `Measurement: ${data.measurement || ''}`,
            `Treatment: ${data.treatment || ''}`,
            `Issue Date: ${data.issue_date || ''}`
        ].join(' | ');

        result.append(heading, details);
        const printBtn = document.createElement('button');
printBtn.textContent = 'Print Certificate Card';
printBtn.style.cssText = 'display:block;margin:20px auto;padding:14px 25px;background:#17243a;color:white;border:1px solid #b99a5b;border-radius:6px;font-size:15px;cursor:pointer;';

printBtn.onclick = () => {
    const card = window.open('', '_blank');
    if (!card) {
        alert('Please allow pop-ups to print the certificate.');
        return;
    }

    const certUrl = 'https://velab-website.sameerqurashi3297.workers.dev/?cert=' + encodeURIComponent(data.certificate_number || '');

    const safe = value => String(value || '').replace(/[&<>"']/g, c => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    })[c]);

    card.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
    <title>VELAB Certificate Card</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>
    <style>
    @page { size: 85.6mm 54mm; margin: 0; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:Arial,sans-serif; color:#17243a; }
    .card {
        width:85.6mm;height:54mm;padding:4mm;
        position:relative;overflow:hidden;
        border:1px solid #b99a5b;
        background:#fff;
        page-break-after:always;
    }
    .brand { text-align:center;font-size:25px;letter-spacing:5px;font-weight:bold; }
    .sub { text-align:center;font-size:7px;letter-spacing:2px;margin-top:1mm; }
    .line { border-top:1px solid #b99a5b;margin:2mm 0; }
    .number { text-align:center;color:#a88745;font-size:11px;font-weight:bold;margin:2mm; }
    .details { font-size:9px;line-height:1.8; }
    .verified { position:absolute;right:4mm;bottom:4mm;border:1px solid #b99a5b;padding:2mm;font-size:8px;font-weight:bold; }
    #qrcode { position:absolute;right:4mm;top:20mm;width:19mm;height:19mm; }
    #qrcode img { width:19mm;height:19mm; }
    .back { background:#fdfcf9;text-align:center;padding:5mm; }
    .back h3 { margin:1mm 0 3mm;letter-spacing:2px; }
    .back p { font-size:8px;line-height:1.5;text-align:left; }
    .back .footer { position:absolute;bottom:4mm;left:4mm;right:4mm;text-align:center;font-size:8px; }
    @media print { .card { page-break-after:always; } }
    </style>
    </head>
    <body>
    <div class="card">
        <div class="brand">VELAB</div>
        <div class="sub">GEMSTONE IDENTIFICATION RECORD</div>
        <div class="line"></div>
        <div class="number">${safe(data.certificate_number)}</div>
        <div class="details">
            Gemstone: ${safe(data.gemstone)}<br>
            Weight: ${safe(data.weight_carat)} Carat<br>
            Shape & Cut: ${safe(data.shape_cut)}<br>
            Measurement: ${safe(data.measurement)}<br>
            Treatment: ${safe(data.treatment)}<br>
            Issue Date: ${safe(data.issue_date)}
        </div>
        <div id="qrcode"></div>
        <div class="verified">VERIFICATION QR</div>
    </div>

    <div class="card back">
        <h3>VELAB</h3>
        <div class="sub">TERMS & CONDITIONS</div>
        <div class="line"></div>
        <p>This certificate is issued by VELAB based on the gemstone examination conducted at the time of inspection. All details are recorded with due care and attention. Gemstone characteristics may vary depending on natural formation and available testing methods.</p>
        <p>Scan the QR code on the front to verify this certificate online.</p>
        <div class="footer">VELAB • GEMSTONE CERTIFICATE VERIFICATION</div>
    </div>

    <script>
    window.onload = function() {
        new QRCode(document.getElementById('qrcode'), {
            text: ${JSON.stringify(certUrl)},
            width: 100,
            height: 100
        });
        setTimeout(function(){ window.print(); }, 1200);
    };
    <\/script>
    </body>
    </html>
    `);

    card.document.close();
};

result.appendChild(printBtn);
    } catch (error) {
        result.textContent = 'Unable to verify right now.';
    }
});
const qrCert = new URLSearchParams(window.location.search).get('cert');

if (qrCert) {
    const certInput = document.getElementById('cert');
    certInput.value = qrCert;
    document.getElementById('form').requestSubmit();
}
