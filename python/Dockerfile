FROM python:3.11-slim
WORKDIR /app
RUN pip install flask gunicorn
COPY app.py gunicorn.conf.py ./
EXPOSE 8000
CMD ["gunicorn", "-c", "gunicorn.conf.py", "app:app", "-b", "0.0.0.0:8000"]

