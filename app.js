document.getElementById('year').textContent = new Date().getFullYear();

const SUPABASE_URL = https://stcocobrfjwkzuhthbce.supabase.co/rest/v1/
const SUPABASE_KEY = sb_publishable_13McMb1NINQkuC_jFCMIWg_Xj8NzPi8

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

    } catch (error) {
        result.textContent = 'Unable to verify right now.';
    }
});
