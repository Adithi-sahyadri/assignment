const cronjob = require('node-cron')
const nodemailer = require('nodemailer')
const password = 'fffr ocbq hmvq xpcr'
async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: "adithishetty22sep@gmail.com",
      pass:password
    }
  });
  const mailOptions = {
    from: 'Skill Lab" <davananayak@gmail,com>',
    to: 'adithishetty22sep@gmail.com',
    subject: 'Test Email from Node.js',
    text: 'This is a test email sent from a Node.js application using Nodemailer.'
  };
  const info = await transporter.sendMail(mailOptions);
  console.log(info);
}
// cronjob.schedule('* * * * * *', () => {
//   console.log('Running a task every second')
// })
cronjob.schedule('*/10 * * * * *', () => {
  console.log('Running a task every 10 seconds')
  sendEmail().catch(console.error);
})
// cronjob.schedule('* */5 * * * *', () => {
//   console.log('Running a task every 5 minutes')
// })