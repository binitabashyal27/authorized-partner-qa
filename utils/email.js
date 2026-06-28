
const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');

async function getOTP() {
  const client = new ImapFlow({
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: {
      user: 'your_email@gmail.com',
      pass: 'Your_Gmail_App_Password' // Gmail App Password match 
    },
    logger: false
  });

  await client.connect();
  await client.mailboxOpen('INBOX');

  console.log("📩 Scanning inbox dynamically for the freshest registration OTP...");

  try {
    let resultOTP = null;
    let attempts = 0;
    const maxAttempts = 5; // Email processing lookup interval blocks

    while (!resultOTP && attempts < maxAttempts) {
      attempts++;
      console.log(`🔍 Search round [${attempts}/${maxAttempts}]... Checking latest emails.`);
      
      const lock = await client.getMailboxLock('INBOX');
      try {
        
        const totalExists = client.mailbox.exists;
        const startSeq = Math.max(1, totalExists - 2);

        const messages = client.fetch(
          { seq: `${startSeq}:${totalExists}` },
          { source: true }
        );

        let emailList = [];
        for await (const msg of messages) {
          const parsed = await simpleParser(msg.source);
          emailList.push(parsed);
        }

        
        emailList.reverse();

        for (const parsed of emailList) {
          const subject = (parsed.subject || "").toLowerCase();
          const bodyText = parsed.text || "";

          if (subject.includes("otp") || subject.includes("verification") || subject.includes("confirm")) {
            const cleanText = bodyText.replace(/\s+/g, " ");
            const match = cleanText.match(/\b\d{6}\b/g);

            if (match) {
              resultOTP = match[match.length - 1];
              break;
            }
          }
        }
      } finally {
        lock.release();
      }

      if (!resultOTP) {
        // Check cycle quick timing configuration (Instant look interval)
        await new Promise(r => setTimeout(r, 2000));
      }
    }

    if (!resultOTP) {
      throw new Error("Target verification token missing inside user secure thread.");
    }

    console.log("✅ LIVE REFRESH SUCCESS! TARGET OTP FOUND:", resultOTP);
    return resultOTP;

  } finally {
    await client.logout();
  }
}

module.exports = { getOTP };
