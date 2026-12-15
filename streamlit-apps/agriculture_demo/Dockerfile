# Vercel container service for this demo (see vercel.json).
# baseUrlPath must match the public rewrite prefix /demos/vanilla-value-chain/ in vercel.json.
FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .

EXPOSE 80
CMD ["sh", "-c", "exec streamlit run app.py --server.port=${PORT:-80} --server.address=0.0.0.0 --server.headless=true --server.baseUrlPath=/demos/vanilla-value-chain --browser.gatherUsageStats=false"]
