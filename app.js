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

    card.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
    <title>VELAB Certificate</title>
    <style>
    @page { size: 85.6mm 54mm; margin: 0; }
    body { margin:0; font-family:Arial,sans-serif; }
    .card {
        width:85.6mm;height:54mm;box-sizing:border-box;
        padding:4mm;background:white;border:1px solid #b99a5b;
        color:#17243a;position:relative;overflow:hidden;
    }
    h2 { text-align:center;margin:0 0 2mm;color:#17243a; }
    .subtitle { text-align:center;font-size:8px;letter-spacing:2px; }
    .number { text-align:center;margin:3mm 0;color:#a88745;font-weight:bold; }
    .details { font-size:10px;line-height:1.9; }
    .footer { position:absolute;bottom:3mm;left:4mm;font-size:8px; }
    </style>
    </head>
    <body>
    <div class="card">
    <h2>VELAB</h2>
    <div class="subtitle">GEMSTONE IDENTIFICATION</div>
    <div class="number">${data.certificate_number || ''}</div>
    <div class="details">
    Gemstone: ${data.gemstone || ''}<br>
    Weight: ${data.weight_carat || ''} Carat<br>
    Shape & Cut: ${data.shape_cut || ''}<br>
    Measurement: ${data.measurement || ''}<br>
    Treatment: ${data.treatment || ''}<br>
    Issue Date: ${data.issue_date || ''}
    </div>
    <div class="footer">VELAB • CERTIFICATE VERIFICATION</div>
    </div>
    </body>
    </html>
    `);

    card.document.close();
    card.print();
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
