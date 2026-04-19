export GEMINI_API_KEY=$(grep GEMINI_API_KEY .env.local | cut -d '=' -f2)
curl https://generativelanguage.googleapis.com/v1beta/models?key=$GEMINI_API_KEY
