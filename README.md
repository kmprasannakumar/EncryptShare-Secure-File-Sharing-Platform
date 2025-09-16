
# EncryptShare – Secure File Sharing Platform

EncryptShare is a secure, end-to-end encrypted file sharing application that allows users to upload files, send download links via email, and ensure only recipients with the correct password can access the files.

## Features
- Secure file upload and download
- Password-protected file access
- Email notification to recipients (no password sent via email)
- Files are deleted after download for extra security
- Modern React frontend and Node.js/Express backend
- MongoDB for file metadata storage
- Mailjet integration for transactional emails

## How It Works
1. **Upload:** Sender uploads a file, sets a password, and enters the recipient's email.
2. **Store:** File is saved on the server, and metadata is stored in MongoDB.
3. **Notify:** Recipient receives an email with a download link and file ID (password is not sent).
4. **Download:** Recipient enters the file ID and password to securely download the file.
5. **Cleanup:** File is deleted from the server after download.

## Local Development

### Prerequisites
- Node.js & npm
- MongoDB Atlas or local MongoDB
- Mailjet account (for email notifications)

### Setup
1. Clone the repository:
	```sh
	git clone https://github.com/kmprasannakumar/EncryptShare-Secure-File-Sharing-Platform.git
	cd EncryptShare-Secure-File-Sharing-Platform
	```
2. Install dependencies for both backend and frontend:
	```sh
	npm install
	cd client
	npm install
	cd ..
	```
3. Create a `.env` file in the root directory with your credentials:
	```env
	MONGO_URI=your_mongodb_connection_string
	MJ_APIKEY_PUBLIC=your_mailjet_public_key
	MJ_APIKEY_PRIVATE=your_mailjet_private_key
	```
4. Start the backend server:
	```sh
	node app.js
	```
5. Start the frontend (in a new terminal):
	```sh
	cd client
	npm run dev
	```

## Deployment
- Deploy backend to a public server (Heroku, AWS, etc.)
- Deploy frontend to Vercel, Netlify, or similar
- Update download links in emails to use your public domain
- Set up SPF/DKIM for your domain in Mailjet for best deliverability

## Security Notes
- Passwords are never sent via email
- Only users with the correct file ID and password can access files
- Files are deleted after download

##Application interface
<img width="1920" height="1023" alt="image" src="https://github.com/user-attachments/assets/1378bb2c-b61f-45db-81fa-6a6347507939" />
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/ae2662b8-d8dc-4b5f-bcff-997b60ad6d14" />
#File Download
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/4986bde8-caa5-4f8d-bb59-1aa04d39c628" />


## License
MIT
