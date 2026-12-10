
export const resetPasswordMailTemplate = (
  fullName: string,
  email: string
) => {
  return `
  <body>
    <div class="email-container">

      <!-- Header -->
      <div class="header">
        <h1 class="logo">Servor</h1>
        <p style="margin: 8px 0 0; font-size: 14px;">
          Secure. Simple. Reliable.
        </p>
      </div>

      <!-- Email Content -->
      <div class="content">
        <h2 style="margin-top: 0; font-size: 23px;">
          Password Reset Request
        </h2>

        <p>Hello ${fullName},</p>

        <p>
          We received a request to reset the password associated
          with your Servor account.
        </p>

        <p>
          This notification is for the account registered with:
          <strong>${email}</strong>
        </p>

        <p>
          If you initiated this request, you can proceed with
          resetting your password through the Servor application.
        </p>

        <p>
          <strong>Security notice:</strong>
          If you did not request a password reset, please ignore
          this email. Your account password has not been changed.
        </p>

        <p style="margin-top: 28px;">
          Best regards,<br />
          <strong>Abhinav Meshram</strong><br />
          Founder, Servor
        </p>
      </div>

      <!-- Footer -->
      <div class="footer">
        <p style="margin: 0 0 8px;">
          Need help? Contact our support team:
          <br />
          <a href="mailto:meshram.abhinav1998@gmail.com">
            meshram.abhinav1998@gmail.com
          </a>
        </p>

        <p style="margin: 12px 0 0;">
          &copy; Servor. All rights reserved.
        </p>
      </div>

    </div>
  </body>
  `;
};
