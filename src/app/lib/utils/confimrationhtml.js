const confirmationHtml = `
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
        color: #007BFF;
      }
      p {
        font-size: 16px;
      }
      .btn {
        display: inline-block;
        margin: 10px 10px 10px 0;
        padding: 12px 25px;
        font-size: 16px;
        text-decoration: none;
        border-radius: 5px;
        color: white;
      }
      .confirm-btn {
        background-color: #28a745;
      }
      .reject-btn {
        background-color: #dc3545;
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
      <h2>New Booking Request</h2>
      <p>Hello Provider,</p>
      <p>You have received a new booking request from <strong>{{userName}}</strong> for <strong>{{serviceName}}</strong> on <strong>{{bookingDate}}</strong>.</p>
      <p>Please confirm or reject the booking by clicking one of the buttons below:</p>
      <a href="{{confirmLink}}" class="btn confirm-btn">Confirm Booking</a>
      <a href="{{rejectLink}}" class="btn reject-btn">Reject Booking</a>
      <p>If you have any questions, please contact support.</p>
      <div class="footer">
        <p>Thank you,<br>Your Service Team</p>
      </div>
    </div>
  </body>
</html>
`;

export default confirmationHtml;
