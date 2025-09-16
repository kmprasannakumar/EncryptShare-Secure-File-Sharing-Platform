require('dotenv').config(); // load .env variables
const express = require('express');
const bodyParser = require('body-parser');
const Mailjet = require('node-mailjet');

const app = express();
app.use(bodyParser.json());

// mailjet send function
async function sendEmailMailjet(receiverEmail, fileID, senderName = "Encrypt Share") {
  const mailjet = Mailjet.apiConnect(
    process.env.MJ_APIKEY_PUBLIC,
    process.env.MJ_APIKEY_PRIVATE
  );

  try {
    const request = await mailjet
      .post('send', { version: 'v3.1' })
      .request({
        Messages: [
          {
            From: {
              Email: "prasannakumar.oxf@gmail.com", // your verified sender email
              Name: senderName
            },
            To: [
              {
                Email: receiverEmail,
                Name: "Recipient"
              }
            ],
            Subject: "Here is your File ID!",
            TextPart: `Dear user, here is your File ID: ${fileID}`,
            HTMLPart: `<h3>Dear user,</h3><br/> Download page: <a href='http://localhost:5173/download'>download page link</a> <br />Here is your File ID: <strong>${fileID}</strong><br /><br /><b>Because of our security policy we don't share passwords. You need to ask the sender for it.</b>`
          }
        ]
      });

    return { success: true, data: request.body };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// test route
app.post('/send-email', async (req, res) => {
  const { email, fileID } = req.body;
  const result = await sendEmailMailjet(email, fileID);
  res.json(result);
});

// start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
