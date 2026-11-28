Ronit's Cafe - QR menu + MongoDB Atlas
1. Upload this whole folder to a new GitHub repository.
2. Netlify > Add new site > Import from Git > pick the repo (no build command needed).
3. Netlify > Site settings > Environment variables > add MONGODB_URI = your Atlas connection string.
4. Redeploy. Your menu is at https://YOUR-SITE.netlify.app/#table-1
5. Orders appear in Atlas > Browse Collections > cafe > orders.
