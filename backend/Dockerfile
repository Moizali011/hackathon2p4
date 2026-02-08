FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements file
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy source code
COPY . .

# Expose port 3000 to match docker-compose.yml
EXPOSE 3000

# Start the application with uvicorn on port 3000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "3000"]