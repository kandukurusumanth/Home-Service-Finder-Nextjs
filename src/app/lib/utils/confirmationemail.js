const bookingConfirmedHtml = `
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        color: #333;
        line-height: 1.5;
      }
      .container {
        max-width: 600px;
        margin: auto;
        padding: 20px;
        border: 1px solid #ddd;
        border-radius: 8px;
        background-color: #f9f9f9;
      }
      h2 {
        color: #28a745;
      }
      p {
        font-size: 16px;
      }
      .footer {
        margin-top: 30px;
        font-size: 14px;
        color: #555;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Booking Confirmed</h2>
      <p>Hello <strong>{{recipientName}}</strong>,</p>
      <p>We are happy to inform you that your booking for <strong>{{serviceName}}</strong> on <strong>{{bookingDate}}</strong> has been <strong>confirmed</strong>.</p>
      <p>Thank you for choosing our service. If you have any questions or need to make changes, please contact us.</p>
      <div class="footer">
        <p>Best regards,<br>Your Service Team</p>
      </div>
    </div>
  </body>
</html>
`;

export default bookingConfirmedHtml;
